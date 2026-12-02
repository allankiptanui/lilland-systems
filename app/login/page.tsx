import { Suspense } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { AuthForm } from '@/components/auth-form';

export const metadata = { title: 'Sign in — Lilland Systems' };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-content py-12 md:py-20">
        <div className="mx-auto max-w-md">
          <p className="eyebrow">Welcome back</p>
          <h1 className="mt-4 font-display text-display-md">Sign in.</h1>
          <Suspense><AuthForm mode="login" /></Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
