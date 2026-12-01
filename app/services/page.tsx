import Link from 'next/link';
import { ArrowUpRight, Bot, Globe, BarChart3, Workflow, TrendingUp, Check } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { services } from '@/lib/services';

const icons = { Globe, Bot, BarChart3, Workflow, TrendingUp } as const;

export const metadata = { title: 'Services — Lilland Systems' };

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-content py-14 md:py-20">
        <p className="eyebrow">Services</p>
        <h1 className="mt-4 max-w-3xl font-display text-display-lg md:text-display-xl">
          Digital infrastructure for small businesses.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-savanna/70 sm:text-lg">
          Five services that work together. Start with a website, add a chatbot, connect analytics, automate the admin, and grow your visibility.
        </p>

        <div className="mt-14 space-y-16 md:space-y-24">
          {services.map((s) => {
            const Icon = icons[s.icon as keyof typeof icons] ?? Globe;
            return (
              <section key={s.slug} id={s.slug} className="scroll-mt-24 border-t border-savanna/10 pt-10 md:pt-14">
                <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-xs text-stone">{s.number}</span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{s.title}</h2>
                    <p className="mt-3 text-sm text-savanna/60">{s.description}</p>
                    <Link href="/contact" className="btn-primary mt-6">Discuss this service <ArrowUpRight size={16} /></Link>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-3 md:col-span-8 md:gap-8">
                    <div>
                      <p className="eyebrow">Benefits</p>
                      <ul className="mt-3 space-y-2 text-sm">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex gap-2">
                            <Check size={14} className="mt-0.5 shrink-0 text-forest" />{b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="eyebrow">Features</p>
                      <ul className="mt-3 space-y-2 text-sm">
                        {s.features.map((f) => (
                          <li key={f} className="flex gap-2">
                            <Check size={14} className="mt-0.5 shrink-0 text-forest" />{f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="eyebrow">Use cases</p>
                      <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                        {s.useCases.map((u) => (
                          <li key={u} className="rounded-full border border-savanna/15 px-3 py-1">{u}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
