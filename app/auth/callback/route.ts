import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Email-confirmation links land here.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const next = url.searchParams.get('next') ?? '/portfolio';
  const safe = next.startsWith('/') && !next.startsWith('//') ? next : '/portfolio';
  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }
  return NextResponse.redirect(new URL(safe, url.origin));
}
