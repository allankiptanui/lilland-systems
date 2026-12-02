'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/browser';

export function AuthForm({ mode }: { mode: 'signup' | 'login' }) {
  const router = useRouter();
  const params = useSearchParams();
  const rawNext = params.get('next') ?? '/portfolio';
  const next = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/portfolio';

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(''); setNotice(''); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') ?? '').trim();
    const password = String(f.get('password') ?? '');
    const supabase = createClient();

    if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: {
          data: {
            full_name: String(f.get('full_name') ?? '').trim(),
            phone: String(f.get('phone') ?? '').trim(),
            business_type: String(f.get('business_type') ?? '')
          },
          emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`
        }
      });
      setBusy(false);
      if (error) return setError(error.message);
      if (!data.session) return setNotice('Check your email and click the confirmation link to continue.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setError('Wrong email or password.');
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      {mode === 'signup' && (
        <>
          <label className="block">
            <span className="eyebrow">Full name</span>
            <input name="full_name" required maxLength={80} autoComplete="name" className="field mt-1.5" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="eyebrow">Phone</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="0712 345 678" className="field mt-1.5" />
            </label>
            <label className="block">
              <span className="eyebrow">Your business</span>
              <select name="business_type" defaultValue="" className="field mt-1.5">
                <option value="">Select…</option>
                <option>Salon / Beauty</option>
                <option>Restaurant / Butchery</option>
                <option>Cleaning / Services</option>
                <option>Retail</option>
                <option>Other</option>
              </select>
            </label>
          </div>
        </>
      )}
      <label className="block">
        <span className="eyebrow">Email</span>
        <input name="email" type="email" required autoComplete="email" className="field mt-1.5" />
      </label>
      <label className="block">
        <span className="eyebrow">Password</span>
        <input name="password" type="password" required minLength={8}
          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className="field mt-1.5" />
      </label>

      {error && <p role="alert" className="rounded-xl bg-clay/15 px-3 py-2 text-sm text-clay">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-forest/15 px-3 py-2 text-sm text-forest">{notice}</p>}

      <button disabled={busy} className="btn-primary w-full disabled:opacity-50">
        {busy ? 'Please wait…' : mode === 'signup' ? 'Create account & view demos' : 'Sign in'}
      </button>

      <p className="text-center text-sm text-savanna/70">
        {mode === 'signup' ? (
          <>Already have an account? <Link href={`/login?next=${encodeURIComponent(next)}`} className="text-gold underline">Sign in</Link></>
        ) : (
          <>New here? <Link href={`/signup?next=${encodeURIComponent(next)}`} className="text-gold underline">Create an account</Link></>
        )}
      </p>
    </form>
  );
}
