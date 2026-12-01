import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { demos } from '@/lib/demos';

export const metadata = { title: 'Portfolio — Lilland Systems' };

export default function PortfolioPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-content py-14 md:py-20">
        <p className="eyebrow">Portfolio</p>
        <h1 className="mt-4 max-w-3xl font-display text-display-lg md:text-display-xl">
          Working demos, not mockups.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-savanna/70 sm:text-lg">
          Every project below is a fully interactive demonstration built to show what we deliver. These are concept projects — not real clients.
        </p>

        <div className="mt-12 space-y-4 md:space-y-6">
          {demos.map((d, i) => (
            <article
              key={d.slug}
              className="grid gap-6 rounded-3xl border border-savanna/10 bg-surface/40 p-6 md:grid-cols-12 md:gap-8 md:p-10"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-sm text-gold">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="demo-tag">Demo project</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone">{d.industry}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{d.title}</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow">Problem</p>
                    <p className="mt-2 text-sm text-savanna/70">{d.problem}</p>
                  </div>
                  <div>
                    <p className="eyebrow">Solution</p>
                    <p className="mt-2 text-sm text-savanna/70">{d.solution}</p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-4">
                <p className="eyebrow">Features</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {d.features.map((f) => (
                    <li key={f} className="text-savanna/70">— {f}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2">
                  <Link href={d.href} className="btn-primary w-full">
                    View live demo <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}