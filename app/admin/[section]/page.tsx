import { notFound } from 'next/navigation';
import { admin } from '@/lib/supabase/admin';
import { StatusSelect } from '@/components/status-select';

export const dynamic = 'force-dynamic';

const KIND: Record<string, string> = {
  orders: 'restaurant:orders',
  bookings: 'salon:bookings',
  quotes: 'cleaning:quotes',
  reservations: 'restaurant:reservations'
};

const fmt = (s: string) => new Date(s).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' });

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-savanna/10 bg-surface/60">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-savanna/10 font-mono text-[10px] uppercase tracking-widest text-stone">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-savanna/10">{children}</tbody>
      </table>
    </div>
  );
}
const Td = ({ children }: { children: React.ReactNode }) => <td className="px-4 py-3 align-top">{children}</td>;

function summary(data: Record<string, any>) {
  if (Array.isArray(data.lines)) {
    return data.lines.map((l: any) => `${l.qty}× ${l.name}`).join(', ') + (data.mode ? ` (${data.mode})` : '');
  }
  return Object.entries(data)
    .filter(([, v]) => typeof v === 'string' || typeof v === 'number')
    .slice(0, 6).map(([k, v]) => `${k}: ${v}`).join(' · ');
}

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const db = admin();

  if (KIND[section]) {
    const { data } = await db.from('records').select('*').eq('kind', KIND[section])
      .order('created_at', { ascending: false }).limit(200);
    return (
      <>
        <h1 className="font-display text-3xl capitalize">{section}</h1>
        <Table head={['When', 'Customer', 'Details', 'Amount', 'Status']}>
          {(data ?? []).map((r) => (
            <tr key={r.id}>
              <Td>{fmt(r.created_at)}</Td>
              <Td>{String(r.data?.name ?? '—')}<br /><span className="text-xs text-stone">{String(r.data?.phone ?? '')}</span></Td>
              <Td><span className="text-savanna/80">{summary(r.data ?? {})}</span></Td>
              <Td>{r.amount ? `KES ${r.amount.toLocaleString()}` : '—'}</Td>
              <Td><StatusSelect id={r.id} value={r.status} /></Td>
            </tr>
          ))}
        </Table>
        {!data?.length && <p className="mt-6 text-sm text-stone">Nothing here yet.</p>}
      </>
    );
  }

  if (section === 'payments') {
    const { data } = await db.from('payments').select('*').order('created_at', { ascending: false }).limit(200);
    return (
      <>
        <h1 className="font-display text-3xl">Payments</h1>
        <Table head={['When', 'Phone', 'Amount', 'Status', 'M-Pesa receipt', 'Note']}>
          {(data ?? []).map((p) => (
            <tr key={p.id}>
              <Td>{fmt(p.created_at)}</Td>
              <Td>{p.phone}</Td>
              <Td>KES {p.amount.toLocaleString()}</Td>
              <Td>{p.status}</Td>
              <Td><span className="font-mono text-xs">{p.mpesa_receipt ?? '—'}</span></Td>
              <Td><span className="text-xs text-stone">{p.result_desc ?? ''}</span></Td>
            </tr>
          ))}
        </Table>
      </>
    );
  }

  if (section === 'users') {
    const { data } = await db.from('profiles').select('*').order('created_at', { ascending: false }).limit(500);
    return (
      <>
        <h1 className="font-display text-3xl">Users</h1>
        <Table head={['Joined', 'Name', 'Email', 'Phone', 'Business', 'Role']}>
          {(data ?? []).map((u) => (
            <tr key={u.id}>
              <Td>{fmt(u.created_at)}</Td><Td>{u.full_name ?? '—'}</Td><Td>{u.email}</Td>
              <Td>{u.phone ?? '—'}</Td><Td>{u.business_type ?? '—'}</Td><Td>{u.role}</Td>
            </tr>
          ))}
        </Table>
      </>
    );
  }

  if (section === 'messages') {
    const { data } = await db.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(200);
    return (
      <>
        <h1 className="font-display text-3xl">Messages</h1>
        <Table head={['When', 'From', 'Business', 'Service', 'Message']}>
          {(data ?? []).map((m) => (
            <tr key={m.id}>
              <Td>{fmt(m.created_at)}</Td>
              <Td>{m.name}<br /><a className="text-xs text-gold" href={`mailto:${m.email}`}>{m.email}</a></Td>
              <Td>{m.business || '—'}</Td><Td>{m.service || '—'}</Td>
              <Td><span className="whitespace-pre-wrap">{m.message}</span></Td>
            </tr>
          ))}
        </Table>
      </>
    );
  }

  notFound();
}
