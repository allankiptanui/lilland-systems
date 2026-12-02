import { NextResponse } from 'next/server';
import { admin } from '@/lib/supabase/admin';
import { applyResult, safeEqual, type Payment } from '@/lib/payments';

const ACK = { ResultCode: 0, ResultDesc: 'Accepted' };

// Safaricom calls this URL. It has no user session, so we protect it with a secret
// token in the URL and by only trusting amounts we already stored.
export async function POST(req: Request) {
  const token = new URL(req.url).searchParams.get('token') ?? '';
  const expected = process.env.MPESA_CALLBACK_TOKEN ?? '';
  if (!expected || !safeEqual(token, expected)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const cb = body?.Body?.stkCallback;
  if (!cb?.CheckoutRequestID) return NextResponse.json(ACK); // nothing useful, don't make Safaricom retry

  const { data: pay } = await admin().from('payments')
    .select('id,status,amount,record_id,mpesa_receipt')
    .eq('checkout_request_id', String(cb.CheckoutRequestID)).maybeSingle();
  if (!pay) return NextResponse.json(ACK);

  const items: { Name: string; Value?: string | number }[] = cb.CallbackMetadata?.Item ?? [];
  const get = (n: string) => items.find((i) => i.Name === n)?.Value;

  await applyResult(pay as Payment, {
    code: Number(cb.ResultCode),
    desc: String(cb.ResultDesc ?? ''),
    receipt: get('MpesaReceiptNumber') ? String(get('MpesaReceiptNumber')) : undefined,
    amount: get('Amount') !== undefined ? Number(get('Amount')) : undefined,
    raw: body
  });
  return NextResponse.json(ACK);
}
