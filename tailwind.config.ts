import type { Config } from 'tailwindcss';

// OpenRuleta's own palette (packages/ui/src/theme.css in the app repo), under the same names.
// Kept in sync by hand, since this is a separate Next.js project.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        'primary-deep': '#1e3a8a',
        'primary-hover': '#1d4ed8',
        ink: '#0b1220',
        surface: '#ffffff',
        tint: '#eef2fb',
        'input-border': '#cbd5e1',
      },
      fontFamily: {
        sans: ['var(--font-brand)', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
