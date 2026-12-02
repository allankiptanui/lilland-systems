import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getUserId } from '@/lib/auth';
import { admin } from '@/lib/supabase/admin';
import { priceOrder } from '@/lib/catalog';

const schema = z.object({
  items: z.array(z.object({ id: z.string().max(30), qty: z.number().int().min(1).max(20) })).min(1).max(30),
  mode: z.enum(['pickup', 'delivery']),
  name: z.string().trim().min(1).max(80),
  phone: z.string().trim().min(7).max(20),
  address: z.string().trim().max(200).optional()
});

export async function POST(req: Request) {
  const userId = await getUserId();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  const b = parsed.data;
  if (b.mode === 'delivery' && !b.address) return NextResponse.json({ error: 'address_required' }, { status: 400 });

  let priced;
  try { priced = priceOrder(b.items, b.mode); }
  catch { return NextResponse.json({ error: 'unknown_item' }, { status: 400 }); }

  const { data, error } = await admin().from('records').insert({
    user_id: userId,
    kind: 'restaurant:orders',
    amount: priced.total,
    data: { ...priced, mode: b.mode, name: b.name, phone: b.phone, address: b.address ?? null }
  }).select('id').single();
  if (error || !data) return NextResponse.json({ error: 'save_failed' }, { status: 500 });

  return NextResponse.json({ recordId: data.id, total: priced.total });
}
