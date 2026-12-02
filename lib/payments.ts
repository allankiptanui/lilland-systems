import { timingSafeEqual } from 'node:crypto';
import { admin } from '@/lib/supabase/admin';

export type Payment = {
  id: string; status: string; amount: number;
  record_id: string | null; mpesa_receipt: string | null;
};

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && x.length > 0 && timingSafeEqual(x, y);
}

// One place that turns an M-Pesa result into database state.
// Used by the callback AND by the polling fallback, and safe to run twice.
export async function applyResult(
  p: Payment,
  r: { code: number; desc?: string; receipt?: string; amount?: number; raw?: unknown }
): Promise<string> {
  let status = r.code === 0 ? 'success' : r.code === 1032 ? 'cancelled' : 'failed';
  if (p.status === 'success' && status !== 'success') return 'success'; // never downgrade
  if (status === 'success' && r.amount !== undefined && r.amount !== p.amount) status = 'review';

  const db = admin();
  await db.from('payments').update({
    status,
    result_code: r.code,
    result_desc: r.desc ?? null,
    mpesa_receipt: r.receipt ?? p.mpesa_receipt ?? null,
    raw: r.raw ?? null,
    updated_at: new Date().toISOString()
  }).eq('id', p.id);

  if (status === 'success' && p.record_id) {
    await db.from('records').update({ status: 'paid' }).eq('id', p.record_id);
  }
  return status;
}
