import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getUserId } from '@/lib/auth';
import { admin } from '@/lib/supabase/admin';
import { normalizePhone, stkPush } from '@/lib/mpesa';

const schema = z.object({ recordId: z.string().uuid(), phone: z.string().min(7).max(20) });

export async function POST(req: Request) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });

  const phone = normalizePhone(parsed.data.phone);
  if (!phone) return NextResponse.json({ error: 'bad_phone' }, { status: 400 });

  const db = admin();
  // The AMOUNT comes from our own database record, never from the browser.
  const { data: rec } = await db.from('records').select('id,amount,status,user_id')
    .eq('id', parsed.data.recordId).eq('user_id', userId).maybeSingle();
  if (!rec || !rec.amount) return NextResponse.json({ error: 'order_not_found' }, { status: 404 });
  if (rec.status === 'paid') return NextResponse.json({ error: 'already_paid' }, { status: 409 });

  // one live attempt at a time
  const { data: live } = await db.from('payments').select('id,created_at')
    .eq('record_id', rec.id).eq('status', 'pending').order('created_at', { ascending: false }).limit(1);
  if (live?.[0] && Date.now() - new Date(live[0].created_at).getTime() < 60_000) {
    return NextResponse.json({ paymentId: live[0].id, reused: true });
  }

  const { data: pay, error } = await db.from('payments')
    .insert({ user_id: userId, record_id: rec.id, amount: rec.amount, phone })
    .select('id').single();
  if (error || !pay) return NextResponse.json({ error: 'save_failed' }, { status: 500 });

  try {
    const r = await stkPush({
      phone, amount: rec.amount,
      reference: `ORD${rec.id.slice(0, 6).toUpperCase()}`,
      description: 'Lilland order'
    });
    await db.from('payments').update({
      merchant_request_id: r.merchantRequestId,
      checkout_request_id: r.checkoutRequestId
    }).eq('id', pay.id);
    return NextResponse.json({ paymentId: pay.id });
  } catch (e) {
    await db.from('payments').update({
      status: 'failed', result_desc: e instanceof Error ? e.message.slice(0, 200) : 'error'
    }).eq('id', pay.id);
    const notConfigured = e instanceof Error && e.message === 'mpesa_not_configured';
    return NextResponse.json({ error: notConfigured ? 'mpesa_not_configured' : 'stk_failed' }, { status: 502 });
  }
}
