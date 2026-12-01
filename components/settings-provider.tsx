'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultSettings, readSettings, writeSettings, type Settings } from '@/lib/settings';

type Ctx = {
  settings: Settings;
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  reset: () => void;
  hydrated: boolean;
};

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSettings(readSettings());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeSettings(settings);
    const root = document.documentElement;

    const apply = () => {
      const resolved =
        settings.theme === 'system'
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : settings.theme;
      root.setAttribute('data-theme', resolved);
      root.setAttribute('data-accent', settings.accent);
      root.setAttribute('data-fontsize', settings.fontSize);
      root.setAttribute('data-reduce-motion', settings.reduceMotion ? 'true' : 'false');
    };

    apply();
    if (settings.theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => apply();
      mq.addEventListener('change', listener);
      return () => mq.removeEventListener('change', listener);
    }
  }, [settings, hydrated]);

  const update: Ctx['update'] = (key, value) =>
    setSettings((s) => ({ ...s, [key]: value }));
  const reset = () => setSettings(defaultSettings);

  return (
    <SettingsContext.Provider value={{ settings, update, reset, hydrated }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
