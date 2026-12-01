import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { rateLimit, clientIp } from '@/lib/rate-limit';

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  business: z.string().trim().max(120).default(''),
  service: z.enum(['', 'Website', 'AI Chatbot', 'Analytics', 'Automation', 'Marketing / SEO']),
  message: z.string().trim().min(10).max(2000)
});

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000))
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  const raw = await req.json().catch(() => null);
  if (raw?.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
  const lead = parsed.data;
  if (!process.env.RESEND_API_KEY || !process.env.LEADS_TO)
    return NextResponse.json({ error: 'not_configured' }, { status: 500 });
  try {
    await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: 'Lilland <leads@lilland.systems>', // use a domain verified in Resend
      to: process.env.LEADS_TO, replyTo: lead.email,
      subject: `New lead: ${lead.name} (${lead.service || 'general'})`,
      text: Object.entries(lead).map(([k, v]) => `${k}: ${v}`).join('\n')
    });
  } catch { return NextResponse.json({ error: 'send_failed' }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}