import { NextResponse } from 'next/server';
import { getUserId } from '@/lib/auth';
import { admin } from '@/lib/supabase/admin';
import { stkQuery } from '@/lib/mpesa';
import { applyResult, type Payment } from '@/lib/payments';

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { id } = await ctx.params;

  const { data: pay } = await admin().from('payments')
    .select('id,status,amount,record_id,mpesa_receipt,checkout_request_id,created_at,result_desc')
    .eq('id', id).eq('user_id', userId).maybeSingle();
  if (!pay) return NextResponse.json({ error: 'not_found' }, { status: 404 });

  let status = pay.status as string;
  let desc = pay.result_desc as string | null;

  // Fallback: if the callback hasn't arrived after 25s, ask Safaricom directly.
  if (status === 'pending' && pay.checkout_request_id && Date.now() - new Date(pay.created_at).getTime() > 25_000) {
    const q = await stkQuery(pay.checkout_request_id);
    if (q) {
      status = await applyResult(pay as Payment, { code: q.code, desc: q.desc });
      desc = q.desc;
    }
  }
  return NextResponse.json({ status, receipt: pay.mpesa_receipt, message: desc });
}
