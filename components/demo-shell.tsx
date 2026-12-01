'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Home, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

const demos = [
  { slug: 'salon', label: 'Lilland Salon', href: '/demos/salon' },
  { slug: 'restaurant', label: 'Lilland Butchery & Restaurant', href: '/demos/restaurant' },
  { slug: 'cleaning', label: 'Lilland Cleaning Co.', href: '/demos/cleaning' },
  { slug: 'chatbot', label: 'Lilland AI Concierge', href: '/demos/chatbot' },
  { slug: 'analytics', label: 'Lilland Analytics', href: '/demos/analytics' }
];

export function DemoShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const current = demos.find((d) => path.startsWith(d.href));

  return (
    <div className="min-h-screen bg-bone">
      <div className="sticky top-0 z-40 border-b border-savanna/10 bg-savanna text-bone">
        <div className="mx-auto flex h-14 w-full max-w-content items-center gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="Back to Lilland Systems">
            <span className="flex h-5 items-end gap-[2px]" aria-hidden>
              <span className="h-1.5 w-[3px] rounded-sm bg-gold" />
              <span className="h-3 w-[3px] rounded-sm bg-gold" />
              <span className="h-5 w-[3px] rounded-sm bg-gold" />
            </span>
            <span className="hidden font-display text-sm font-semibold sm:inline">Lilland</span>
          </Link>
          <span className="h-5 w-px bg-bone/20" />
          <div className="relative flex-1">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1.5 text-sm font-medium hover:text-gold"
            >
              <span className="demo-tag !bg-gold/20 !text-gold">Demo</span>
              <span className="truncate">{current?.label ?? 'Select demo'}</span>
              <ChevronDown size={14} className="opacity-60" />
            </button>
            {open && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-savanna/10 bg-bone shadow-xl">
                  {demos.map((d) => (
                    <Link
                      key={d.slug}
                      href={d.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-b border-savanna/5 px-4 py-3 text-sm last:border-0 hover:bg-gold/10 ${current?.slug === d.slug ? 'bg-gold/5 font-medium' : ''}`}
                    >
                      {d.label}
                      {current?.slug === d.slug && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
          <Link
            href="/"
            className="hidden items-center gap-1 rounded-full border border-bone/20 px-3 py-1.5 text-xs text-bone/80 hover:border-gold hover:text-gold sm:inline-flex"
          >
            <Home size={12} /> Lilland site <ArrowUpRight size={12} />
          </Link>
          <Link href="/" className="sm:hidden" aria-label="Home">
            <Home size={18} />
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
