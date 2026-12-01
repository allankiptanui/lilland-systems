import { NextResponse } from 'next/server';
import { matchFaq, type BusinessSlug } from '@/lib/demo-config';

export async function POST(req: Request) {
  try {
    const { business, messages } = await req.json() as {
      business: BusinessSlug;
      messages: { role: string; text: string }[];
    };

    const last = messages?.[messages.length - 1]?.text ?? '';
    const reply = matchFaq(business, last);

    // Simulate network latency for realistic typing feel
    await new Promise((r) => setTimeout(r, 350));
    return NextResponse.json({ reply, mode: 'demo' });
  } catch {
    return NextResponse.json({ reply: 'Sorry, something went wrong. Please try again.', mode: 'error' }, { status: 500 });
  }
}
