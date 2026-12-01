export type Theme = 'light' | 'dark' | 'system';
export type Accent = 'gold' | 'sage' | 'ember' | 'ocean';
export type FontSize = 'compact' | 'comfortable' | 'large';

export type Settings = {
  theme: Theme;
  accent: Accent;
  fontSize: FontSize;
  reduceMotion: boolean;
  showDemosInNav: boolean;
};

export const defaultSettings: Settings = {
  theme: 'system',
  accent: 'gold',
  fontSize: 'comfortable',
  reduceMotion: false,
  showDemosInNav: true
};

export const SETTINGS_KEY = 'lilland:settings';

export function readSettings(): Settings {
  if (typeof window === 'undefined') return defaultSettings;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return { ...defaultSettings, ...parsed };
  } catch {
    return defaultSettings;
  }
}

export function writeSettings(s: Settings) {
  if (typeof window === 'undefined') return;
  try { window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {}
}
