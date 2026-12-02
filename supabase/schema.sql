-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, phone text, business_type text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone, business_type)
  values (new.id, new.email,
          new.raw_user_meta_data->>'full_name',
          new.raw_user_meta_data->>'phone',
          new.raw_user_meta_data->>'business_type');
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- bookings, orders, quotes, reservations all live here (kind tells them apart)
create table public.records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  data jsonb not null default '{}',
  amount integer,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
create index records_kind_created on public.records (kind, created_at desc);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  record_id uuid references public.records(id) on delete set null,
  amount integer not null,
  phone text not null,
  status text not null default 'pending'
    check (status in ('pending','success','failed','cancelled','review')),
  merchant_request_id text,
  checkout_request_id text unique,
  mpesa_receipt text,
  result_code integer,
  result_desc text,
  raw jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, business text, service text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: users can only READ their own rows.
-- ALL writes go through our API routes using the server-only service key,
-- so nobody can insert fake "paid" orders straight from the browser.
alter table public.profiles enable row level security;
alter table public.records enable row level security;
alter table public.payments enable row level security;
alter table public.contact_messages enable row level security;

create policy "read own profile" on public.profiles for select using (auth.uid() = id);
create policy "read own records" on public.records for select using (auth.uid() = user_id);
create policy "read own payments" on public.payments for select using (auth.uid() = user_id);
-- contact_messages: no policies = service key only

-- AFTER you sign up on the site, make yourself admin:
-- update public.profiles set role = 'admin' where email = 'YOU@EXAMPLE.COM';
