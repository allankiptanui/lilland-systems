import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getUserId } from '@/lib/auth';
import { admin } from '@/lib/supabase/admin';

const schema = z.object({
  // only these kinds can be written from the browser; orders go through /api/orders
  kind: z.enum(['salon:bookings', 'cleaning:quotes', 'restaurant:reservations']),
  data: z.record(z.string(), z.unknown())
});

export async function POST(req: Request) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  if (JSON.stringify(parsed.data.data).length > 4000) {
    return NextResponse.json({ error: 'too_large' }, { status: 413 });
  }

  const amount = Number((parsed.data.data as Record<string, unknown>).total ?? NaN);
  const { error } = await admin().from('records').insert({
    user_id: userId,
    kind: parsed.data.kind,
    data: parsed.data.data,
    amount: Number.isFinite(amount) ? Math.round(amount) : null
  });
  if (error) return NextResponse.json({ error: 'save_failed' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
