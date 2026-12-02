import Link from 'next/link';
import { ArrowUpRight, Bot, Globe, BarChart3, Workflow, TrendingUp, Zap } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { MobileCta } from '@/components/mobile-cta';
import { services } from '@/lib/services';
import { demos } from '@/lib/demos';

const icons = { Globe, Bot, BarChart3, Workflow, TrendingUp } as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="pb-24 md:pb-0">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
            <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-clay/10 blur-3xl" />
          </div>

          <div className="container-content grid gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-28">
            <div className="md:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-savanna/15 bg-surface/50 px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-gold animate-pulseSoft" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-savanna/70">
                  Nairobi · Available for projects
                </span>
              </span>

              <h1 className="mt-6 font-display text-display-xl text-savanna animate-rise">
                Systems that <em className="text-gold not-italic font-display italic">grow</em> with you.
              </h1>

              <p className="mt-6 max-w-xl text-base text-savanna/70 sm:text-lg animate-rise" style={{ animationDelay: '80ms' }}>
                Lilland builds websites, AI customer service, analytics, and automation for ambitious small businesses — the digital infrastructure big companies take for granted.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 animate-rise" style={{ animationDelay: '160ms' }}>
                <Link href="/portfolio" className="btn-primary">
                  Explore live demos <ArrowUpRight size={16} />
                </Link>
                <Link href="/contact" className="btn-secondary">Start a project</Link>
              </div>
            </div>

            <div className="md:col-span-5 animate-rise" style={{ animationDelay: '240ms' }}>
              <div className="rounded-3xl border border-savanna/10 bg-surface/70 p-6 shadow-sm md:p-8">
                <p className="eyebrow">The gap we close</p>
                <dl className="mt-6 space-y-5">
                  {[
                    ['88%', 'of Kenyan salons have no website'],
                    ['6.2%', 'of surveyed MSMEs operate a website'],
                    ['<40%', 'of Kenyan SMEs have any web presence']
                  ].map(([stat, label]) => (
                    <div key={label} className="border-b border-savanna/10 pb-4 last:border-0 last:pb-0">
                      <dt className="font-display text-3xl font-semibold text-savanna md:text-4xl">{stat}</dt>
                      <dd className="mt-1 text-sm text-savanna/60">{label}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-stone">
                  Kenyan SME digital adoption, 2025–2026
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="border-t border-savanna/10">
          <div className="container-content py-14 md:py-20">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">01 — What we do</p>
                <h2 className="mt-3 font-display text-display-lg">Five services. One system.</h2>
              </div>
              <Link href="/services" className="link-arrow">All services <ArrowUpRight size={14} /></Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const Icon = icons[s.icon as keyof typeof icons] ?? Globe;
                return (
                  <Link
                    key={s.slug}
                    href={`/services#${s.slug}`}
                    className="group card animate-rise"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-savanna">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <span className="font-mono text-xs text-stone">{s.number}</span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold leading-snug">{s.title}</h3>
                    <p className="mt-2 text-sm text-savanna/60">{s.short}</p>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-savanna group-hover:text-gold">
                      Learn more <ArrowUpRight size={14} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section className="border-t border-savanna/10 bg-savanna text-bone">
          <div className="container-content py-14 md:py-20">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-bone/40">02 — Live demos</p>
                <h2 className="mt-3 font-display text-display-lg">Not screenshots. Working products.</h2>
              </div>
              <Link href="/portfolio" className="link-arrow text-bone hover:text-gold">
                View all demos <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {demos.slice(0, 3).map((d, i) => (
                <Link
                  key={d.slug}
                  href={d.href}
                  className="group rounded-3xl border border-bone/10 p-6 transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:bg-bone/5 animate-rise"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="demo-tag">Demo</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-bone/40">{d.industry}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold">{d.title}</h3>
                  <p className="mt-2 text-sm text-bone/60">{d.problem}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-gold">
                    View live demo <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="container-content py-14 md:py-20">
          <p className="eyebrow">03 — How we work</p>
          <h2 className="mt-3 font-display text-display-lg">A process built for small businesses.</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {[
              ['01', 'Discover', 'We audit your current online presence and map the gaps.'],
              ['02', 'Design', 'We build a free mockup before you commit to anything.'],
              ['03', 'Build', 'We ship the site, chatbot, and analytics in 7–21 days.'],
              ['04', 'Grow', 'We maintain, optimize, and report monthly.']
            ].map(([n, t, d]) => (
              <div key={n} className="border-t border-savanna/20 pt-5">
                <span className="font-mono text-xs text-gold">{n}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-savanna/60">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-savanna/10">
          <div className="container-content py-14 md:py-20">
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">04 — Testimonials</p>
              <span className="demo-tag">Sample data</span>
            </div>
            <h2 className="mt-3 font-display text-display-md">Placeholder testimonials for layout demonstration.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ['"The booking flow alone paid for the site in the first month."', 'Salon owner — demo quote'],
                ['"Customers finally order without calling us."', 'Restaurant owner — demo quote'],
                ['"I can see which services are actually profitable now."', 'Cleaning company owner — demo quote']
              ].map(([quote, role]) => (
                <figure key={role} className="card">
                  <blockquote className="font-display text-lg leading-snug">{quote}</blockquote>
                  <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-widest text-stone">{role}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-xs text-stone">
              These are placeholder quotes for layout purposes only — not real client testimonials.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="container-content pb-16 md:pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-gold p-8 sm:p-10 md:p-16">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-[280px] w-[280px] rounded-full bg-bone/20 blur-3xl" />
            <p className="eyebrow text-savanna/60">Ready when you are</p>
            <h2 className="mt-3 max-w-2xl font-display text-display-lg text-savanna">
              Let&apos;s build the digital system your business deserves.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start a project <Zap size={16} /></Link>
              <Link href="/pricing" className="btn-secondary border-savanna/30 text-savanna hover:bg-savanna hover:text-bone">
                See pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  );
}
