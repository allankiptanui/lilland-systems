import { admin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

async function count(table: string, filter?: (q: any) => any) {
  let q: any = admin().from(table).select('*', { count: 'exact', head: true });
  if (filter) q = filter(q);
  const { count: c } = await q;
  return c ?? 0;
}

export default async function AdminHome() {
  const db = admin();
  const [users, orders, bookings, quotes, messages, paidCount] = await Promise.all([
    count('profiles'),
    count('records', (q) => q.eq('kind', 'restaurant:orders')),
    count('records', (q) => q.eq('kind', 'salon:bookings')),
    count('records', (q) => q.eq('kind', 'cleaning:quotes')),
    count('contact_messages'),
    count('payments', (q) => q.eq('status', 'success'))
  ]);
  const { data: paid } = await db.from('payments').select('amount').eq('status', 'success');
  const revenue = (paid ?? []).reduce((s, p) => s + p.amount, 0);

  const cards: [string, string | number][] = [
    ['Users', users], ['Orders', orders], ['Bookings', bookings], ['Quotes', quotes],
    ['Messages', messages], ['Successful payments', paidCount], ['Revenue (KES)', revenue.toLocaleString()]
  ];

  return (
    <>
      <h1 className="font-display text-3xl">Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-savanna/10 bg-surface/60 p-4">
            <p className="eyebrow">{label}</p>
            <p className="mt-2 font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>
    </>
  );
}
