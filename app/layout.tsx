import type { Metadata, Viewport } from 'next';
import KitScripts from '../components/KitScripts';
import { asset } from './base';

const TITLE = 'OpenRuleta: sorteo para eventos, de la inscripción a la rueda';
const DESCRIPTION =
  'Formulario de inscripción por QR y rueda de ganadores sobre un solo proyecto de Supabase, open source con licencia MIT y probado con 1000 inscripciones en simultáneo.';

export const metadata: Metadata = {
  metadataBase: new URL('https://lorengrz.github.io/landing-openruleta/'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  icons: { icon: { url: asset('favicon.svg'), type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title: TITLE,
    description: 'Inscripción por QR y rueda de ganadores sobre Supabase. Open source, licencia MIT.',
    images: [{ url: asset('wheel.png'), width: 1204, height: 983 }],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f6f8fc',
};

// The palette and type exactly as `start.mjs brand` printed them: OpenRuleta's own colours
// (packages/ui/src/theme.css) on the dealt pairing. It stays after the kit's stylesheets.
const ROOT_TOKENS = `:root {
  --p-bg: #f6f8fc; --p-surface: #ffffff; --p-ink: #0b1220; --p-muted: #5b6472;
  --p-accent: #2563eb; --p-accent-ink: #f6f8fc; --p-action: #2563eb; --p-action-ink: #f6f8fc;
  --p-inv-bg: #0b1220; --p-inv-surface: #181f2d; --p-inv-ink: #f6f8fc; --p-inv-muted: #9297a1;
  --p-inv-accent: #f6f8fc; --p-inv-accent-ink: #0b1220; --p-inv-action: #f6f8fc; --p-inv-action-ink: #0b1220;
  --font-display: "Instrument Sans", system-ui, sans-serif;
  --font-text: "Instrument Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.028em;
  --display-tracking-xl: -0.036em;
  --display-stretch: 96%;
  --ly-scale: 1.04;
}`;

// Set before the first paint: the hero's words wait for the motion layer (700ms at most), and the
// moments get their guard class.
const HEAD_FLAGS = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`;

const KIT_CSS = [
  'assets/system.css',
  'assets/ui/cards.css',
  'assets/motion/motion.css',
  'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css',
  'assets/icons/icon.css',
];

const FRAGMENT_CSS = [
  'assets/ui/base.css',
  'assets/ui/toggles/fragment.css',
  'assets/ui/checklist/fragment.css',
  'assets/ui/terminal-run/fragment.css',
  'assets/ui/integrations/fragment.css',
  'assets/diagrams/diagram.css',
];

const MODULE_PRELOAD = [
  'assets/moments/moments.js',
  'assets/moments/lib.js',
  'assets/moments/liquid-type/moment.js',
  'assets/moments/marquee-row/moment.js',
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="soft"
      data-ground="sand"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=DM+Mono:wght@400;500&display=swap"
        />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        {FRAGMENT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} />
        ))}
        <link rel="stylesheet" href={asset('page.css')} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_FLAGS }} />
        <script src={asset('assets/backgrounds/backgrounds.js')} />
        {MODULE_PRELOAD.map((href) => (
          <link key={href} rel="modulepreload" href={asset(href)} />
        ))}
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
