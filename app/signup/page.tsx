import { Suspense } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { AuthForm } from '@/components/auth-form';

export const metadata = { title: 'Create account — Lilland Systems' };

export default function SignupPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-content py-12 md:py-20">
        <div className="mx-auto max-w-md">
          <p className="eyebrow">Free access</p>
          <h1 className="mt-4 font-display text-display-md">Create an account to try the live demos.</h1>
          <p className="mt-3 text-sm text-savanna/70">
            Takes 30 seconds. Your account lets you place test orders, book demo appointments and see
            how the admin dashboard receives them.
          </p>
          <Suspense><AuthForm mode="signup" /></Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
