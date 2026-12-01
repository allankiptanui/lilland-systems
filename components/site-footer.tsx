import Link from 'next/link';
import { site, nav } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-savanna/10 bg-surface/40">
      <div className="container-content grid gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 items-end gap-[3px]" aria-hidden>
              <span className="h-2 w-[3px] rounded-sm bg-gold" />
              <span className="h-4 w-[3px] rounded-sm bg-gold" />
              <span className="h-6 w-[3px] rounded-sm bg-gold" />
            </span>
            <p className="font-display text-2xl font-semibold">{site.name}</p>
          </div>
          <p className="mt-3 max-w-sm text-sm text-savanna/60">{site.tagline}</p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-stone">{site.location}</p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 space-y-1">
            {[...nav, { label: 'Settings', href: '/settings' }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-9 items-center text-sm text-savanna/70 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={`mailto:${site.email}`} className="flex min-h-9 items-center text-sm text-savanna/70 hover:text-gold">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} className="flex min-h-9 items-center text-sm text-savanna/70 hover:text-gold">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={site.socials.instagram} className="flex min-h-9 items-center text-sm text-savanna/70 hover:text-gold">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.socials.linkedin} className="flex min-h-9 items-center text-sm text-savanna/70 hover:text-gold">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-savanna/10">
        <div className="container-content flex flex-col gap-2 py-6 text-xs text-stone md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Demo projects are clearly labelled. No fictional business is presented as a real client.</p>
        </div>
      </div>
    </footer>
  );
}