'use client';
import { useState } from 'react';
import {
  Check,
  Download,
  Monitor,
  Moon,
  RotateCcw,
  Sun
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { useSettings } from '@/components/settings-provider';

type ThemeOption = 'light' | 'dark' | 'system';
type AccentOption = 'gold' | 'sage' | 'ember' | 'ocean';
type FontOption = 'compact' | 'comfortable' | 'large';

export default function SettingsPage() {
  const { settings, update, reset, hydrated } = useSettings();
  const [saved, setSaved] = useState(false);

  function flash() {
    setSaved(true);
    setTimeout(() => setSaved(false), 1400);
  }

  function download() {
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lilland-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  const themes: [ThemeOption, typeof Sun, string][] = [
    ['light', Sun, 'Light'],
    ['dark', Moon, 'Dark'],
    ['system', Monitor, 'System']
  ];

  const accents: [AccentOption, string][] = [
    ['gold', '#E8B34A'],
    ['sage', '#4A7C59'],
    ['ember', '#D96C3F'],
    ['ocean', '#3A76D6']
  ];

  const fonts: FontOption[] = ['compact', 'comfortable', 'large'];

  return (
    <>
      <SiteHeader />
      <main className="container-content py-12 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Settings</p>
          <h1 className="mt-4 font-display text-display-lg">Your preferences.</h1>
          <p className="mt-4 text-sm text-savanna/70 md:text-base">
            These settings apply across the site and are saved to this browser. This page demonstrates the kind of configurable interface we build for clients.
          </p>
        </div>

        <div className="mt-6 h-5">
          {hydrated && saved && (
            <div className="inline-flex items-center gap-2 rounded-full bg-forest/15 px-3 py-1.5 text-xs text-forest animate-fade">
              <Check size={14} /> Saved
            </div>
          )}
        </div>

        <div className="mt-4 grid gap-4 md:gap-6">
          {/* Appearance */}
          <section className="rounded-3xl border border-savanna/10 bg-surface/60 p-5 md:p-8">
            <h2 className="font-display text-xl font-semibold">Appearance</h2>
            <p className="mt-1 text-sm text-savanna/60">Theme, accent color, and text size.</p>

            <div className="mt-6 space-y-6">
              <div>
                <p className="eyebrow">Theme</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {themes.map(([value, Icon, label]) => (
                    <button
                      key={value}
                      onClick={() => { update('theme', value); flash(); }}
                      className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-xs transition ${
                        settings.theme === value
                          ? 'border-gold bg-gold/10 text-savanna'
                          : 'border-savanna/15 text-savanna/70 hover:border-savanna/30'
                      }`}
                    >
                      <Icon size={18} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow">Accent</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {accents.map(([value, hex]) => (
                    <button
                      key={value}
                      onClick={() => { update('accent', value); flash(); }}
                      className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs capitalize transition ${
                        settings.accent === value
                          ? 'border-savanna bg-savanna/5'
                          : 'border-savanna/15 hover:border-savanna/40'
                      }`}
                    >
                      <span className="h-4 w-4 rounded-full ring-1 ring-black/5" style={{ background: hex }} />
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow">Text size</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {fonts.map((value) => (
                    <button
                      key={value}
                      onClick={() => { update('fontSize', value); flash(); }}
                      className={`min-h-12 rounded-2xl border px-2 py-2 text-xs capitalize transition ${
                        settings.fontSize === value
                          ? 'border-gold bg-gold/10'
                          : 'border-savanna/15 hover:border-savanna/30'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Motion */}
          <section className="rounded-3xl border border-savanna/10 bg-surface/60 p-5 md:p-8">
            <h2 className="font-display text-xl font-semibold">Motion & accessibility</h2>
            <div className="mt-6">
              <Toggle
                label="Reduce motion"
                hint="Disable animations and transitions across the site."
                value={settings.reduceMotion}
                onChange={(v) => { update('reduceMotion', v); flash(); }}
              />
            </div>
          </section>

          {/* Demo preferences */}
          <section className="rounded-3xl border border-savanna/10 bg-surface/60 p-5 md:p-8">
            <h2 className="font-display text-xl font-semibold">Demo preferences</h2>
            <div className="mt-6">
              <Toggle
                label="Show demos in navigation"
                hint="Toggle the quick demo links in the header."
                value={settings.showDemosInNav}
                onChange={(v) => { update('showDemosInNav', v); flash(); }}
              />
            </div>
          </section>

          {/* Data */}
          <section className="rounded-3xl border border-savanna/10 bg-surface/60 p-5 md:p-8">
            <h2 className="font-display text-xl font-semibold">Data</h2>
            <p className="mt-1 text-sm text-savanna/60">
              Your settings live in this browser only. Nothing is sent to a server.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={download} className="btn-secondary">
                <Download size={16} /> Export settings
              </button>
              <button onClick={() => { reset(); flash(); }} className="btn-secondary">
                <RotateCcw size={16} /> Reset to defaults
              </button>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function Toggle({
  label,
  hint,
  value,
  onChange
}: {
  label: string;
  hint: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="font-medium">{label}</p>
        <p className="text-sm text-savanna/60">{hint}</p>
      </div>
      <button
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          value ? 'bg-gold' : 'bg-savanna/20'
        }`}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-bone shadow-sm transition-all ${
            value ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  );
}
