'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/browser';

export function AuthButton() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let supabase: ReturnType<typeof createClient>;
    try { supabase = createClient(); } catch { setReady(true); return; }
    supabase.auth.getUser().then(({ data }) => { setEmail(data.user?.email ?? null); setReady(true); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setEmail(s?.user?.email ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!ready) return null;
  if (!email) {
    return <Link href="/login" className="text-sm text-savanna/70 hover:text-gold">Sign in</Link>;
  }
  return (
    <button
      onClick={async () => { await createClient().auth.signOut(); router.push('/'); router.refresh(); }}
      className="text-sm text-savanna/70 hover:text-gold"
      title={email}
    >
      Sign out
    </button>
  );
}
