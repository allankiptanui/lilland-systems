'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Menu, Settings as SettingsIcon, X } from 'lucide-react';
import { nav, site } from '@/lib/site';
import { AuthButton } from '@/components/auth-button';
import { useSettings } from '@/components/settings-provider';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { settings } = useSettings();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-savanna/10 bg-bone/85 backdrop-blur-md supports-[backdrop-filter]:bg-bone/70">
        <div className="container-content flex h-14 items-center justify-between md:h-16">
          <Link href="/" className="flex items-center gap-2.5" aria-label={site.name}>
            <span className="flex h-6 items-end gap-[3px]" aria-hidden>
              <span className="h-2 w-[3px] rounded-sm bg-gold" />
              <span className="h-4 w-[3px] rounded-sm bg-gold" />
              <span className="h-6 w-[3px] rounded-sm bg-gold" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight md:text-xl">{site.name}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-savanna/70 transition-colors hover:bg-savanna/5 hover:text-savanna"
              >
                {item.label}
              </Link>
            ))}
            {settings.showDemosInNav && (
              <Link
                href="/portfolio"
                className="rounded-full px-3 py-2 text-sm text-gold transition-colors hover:bg-gold/10"
              >
                Demos
              </Link>
            )}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/settings"
              aria-label="Settings"
              className="flex h-10 w-10 items-center justify-center rounded-full text-savanna/70 transition-colors hover:bg-savanna/5 hover:text-savanna"
            >
              <SettingsIcon size={18} />
            </Link>
            <AuthButton />
            <Link href="/contact" className="btn-primary !py-2.5 !px-5">Start a project</Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <Link
              href="/settings"
              aria-label="Settings"
              className="flex h-11 w-11 items-center justify-center rounded-full text-savanna/70 active:bg-savanna/5"
            >
              <SettingsIcon size={20} />
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full active:bg-savanna/5"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-bone md:hidden animate-fade">
          <div className="container-content flex h-14 items-center justify-between border-b border-savanna/10">
            <span className="flex items-center gap-2.5">
              <span className="flex h-6 items-end gap-[3px]" aria-hidden>
                <span className="h-2 w-[3px] rounded-sm bg-gold" />
                <span className="h-4 w-[3px] rounded-sm bg-gold" />
                <span className="h-6 w-[3px] rounded-sm bg-gold" />
              </span>
              <span className="font-display text-lg font-semibold">{site.name}</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full active:bg-savanna/5"
            >
              <X size={22} />
            </button>
          </div>
          <nav className="container-content flex flex-col gap-1 py-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-between rounded-2xl px-4 text-lg active:bg-savanna/5"
              >
                {item.label}
                <ArrowUpRight size={18} className="text-stone" />
              </Link>
            ))}
            {settings.showDemosInNav && (
              <Link
                href="/portfolio"
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-between rounded-2xl px-4 text-lg text-gold active:bg-gold/10"
              >
                Demos
                <ArrowUpRight size={18} />
              </Link>
            )}
            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center gap-3 rounded-2xl px-4 text-lg active:bg-savanna/5"
            >
              <SettingsIcon size={18} className="text-stone" /> Settings
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              Start a project
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
