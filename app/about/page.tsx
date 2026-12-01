import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata = { title: 'About — Lilland Systems' };

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-content py-14 md:py-20">
        <p className="eyebrow">About</p>
        <h1 className="mt-4 max-w-3xl font-display text-display-lg md:text-display-xl">
          A studio built for the businesses most agencies ignore.
        </h1>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="font-display text-2xl font-semibold">Mission</h2>
            <p className="mt-3 text-savanna/70">
              Give East African small businesses the same digital infrastructure that large companies take for granted — without enterprise pricing or enterprise complexity.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">Vision</h2>
            <p className="mt-3 text-savanna/70">
              Every salon, restaurant, cleaning company, and shop in the region operating with a professional website, an AI assistant, and data-driven decisions.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">Approach</h2>
            <p className="mt-3 text-savanna/70">
              We build a free mockup before asking for payment. We ship in weeks, not months. We price for the market we serve, not for Silicon Valley.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold">Technology</h2>
            <p className="mt-3 text-savanna/70">
              Next.js, TypeScript, Tailwind, and provider-agnostic AI. We choose tools that are maintainable by a small team and portable if you ever want to move.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-savanna/10 bg-surface/50 p-6 md:p-10">
          <p className="eyebrow">Our philosophy</p>
          <p className="mt-4 max-w-3xl font-display text-xl leading-snug md:text-2xl">
            A website is not a brochure. It is a 24/7 employee that answers questions, captures leads, books appointments, and tells you what your customers actually want. That is the standard we build to.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
