import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getUserId, isAdmin } from '@/lib/auth';
import { admin } from '@/lib/supabase/admin';

const schema = z.object({ status: z.enum(['new', 'confirmed', 'paid', 'completed', 'cancelled']) });

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const userId = await getUserId();
  if (!userId || !(await isAdmin(userId))) return NextResponse.json({ error: 'forbidden' }, { status: 403 });

  const { id } = await ctx.params;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });

  const { error } = await admin().from('records').update({ status: parsed.data.status }).eq('id', id);
  if (error) return NextResponse.json({ error: 'save_failed' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
