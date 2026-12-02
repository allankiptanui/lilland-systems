import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter, JetBrains_Mono, Geist } from 'next/font/google';
import './globals.css';
import { SettingsProvider } from '@/components/settings-provider';
import { ThemeScript } from '@/components/theme-script';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap'
});
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  title: 'Lilland Systems — Digital infrastructure for growing businesses',
  description:
    'Websites, AI customer service, analytics, and automation for ambitious small businesses in Kenya and East Africa.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F3EC' },
    { media: '(prefers-color-scheme: dark)', color: '#090C0A' }
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={cn(instrument.variable, inter.variable, jetbrains.variable, "font-sans", geist.variable)}>
      <body>
        <ThemeScript />
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
