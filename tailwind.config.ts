import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: 'rgb(var(--bone) / <alpha-value>)',
        savanna: 'rgb(var(--savanna) / <alpha-value>)',
        gold: 'rgb(var(--gold) / <alpha-value>)',
        clay: 'rgb(var(--clay) / <alpha-value>)',
        forest: 'rgb(var(--forest) / <alpha-value>)',
        stone: 'rgb(var(--stone) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        ink: 'rgb(var(--d-ink) / <alpha-value>)',
        paper: 'rgb(var(--d-paper) / <alpha-value>)',
        brand: 'rgb(var(--d-brand) / <alpha-value>)',
        spark: 'rgb(var(--d-spark) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-instrument)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace']
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 8vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4.25rem)', { lineHeight: '1', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.75rem, 3.5vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }]
      },
      maxWidth: { content: '1240px' },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        fade: {
          from: { opacity: '0' },
          to: { opacity: '1' }
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' }
        }
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.2,0.7,0.2,1) both',
        fade: 'fade 0.6s ease-out both',
        pulseSoft: 'pulseSoft 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
export default config;
