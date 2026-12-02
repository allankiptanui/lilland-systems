import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { admin } from '@/lib/supabase/admin';

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  business: z.string().trim().max(150).optional().default(''),
  service: z.string().trim().max(100).optional().default(''),
  message: z.string().trim().min(5).max(3000),
  website: z.string().optional() // honeypot
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  const b = parsed.data;
  if (b.website) return NextResponse.json({ ok: true }); // bot

  // 1. store in database (visible in /admin/messages) if Supabase is configured
  try {
    await admin().from('contact_messages').insert({
      name: b.name, email: b.email, business: b.business, service: b.service, message: b.message
    });
  } catch { /* supabase not configured yet; continue */ }

  // 2. email notification if Resend is configured
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (key && to) {
    try {
      await new Resend(key).emails.send({
        from: process.env.CONTACT_FROM_EMAIL ?? 'Lilland Systems <onboarding@resend.dev>',
        to,
        replyTo: b.email,
        subject: `New enquiry from ${b.name}`,
        text: `Name: ${b.name}\nEmail: ${b.email}\nBusiness: ${b.business}\nService: ${b.service}\n\n${b.message}`
      });
    } catch { /* don't fail the visitor */ }
  }
  return NextResponse.json({ ok: true });
}
