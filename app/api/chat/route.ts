import { NextResponse } from 'next/server';
import { z } from 'zod';
import { matchFaq } from '@/lib/demo-config';
import { rateLimit, clientIp } from '@/lib/rate-limit';

const body = z.object({
  business: z.enum(['salon', 'restaurant', 'cleaning']),
  messages: z.array(z.object({ role: z.enum(['user', 'bot']), text: z.string().max(500) })).min(1).max(20)
});

export async function POST(req: Request) {
  if (Number(req.headers.get('content-length') ?? 0) > 16_000)
    return NextResponse.json({ reply: 'Message too large.' }, { status: 413 });
  if (!rateLimit(`chat:${clientIp(req)}`, 20))
    return NextResponse.json({ reply: 'Too many messages. Please slow down.' }, { status: 429 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ reply: 'Invalid request.' }, { status: 400 });
  const last = parsed.data.messages.at(-1)!;
  if (last.role !== 'user') return NextResponse.json({ reply: 'Invalid request.' }, { status: 400 });
  return NextResponse.json({ reply: matchFaq(parsed.data.business, last.text), mode: 'demo' });
}