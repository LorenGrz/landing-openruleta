import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The app's own type: Montserrat for everything, the same weights its two apps load.
const montserrat = Montserrat({ variable: '--font-brand', subsets: ['latin'], weight: ['400', '500', '600', '700'] });

const title = 'OpenRuleta: sorteo para eventos con inscripción por QR';
const description =
  'La gente se anota desde el celular escaneando un QR y el sorteo se hace en una rueda proyectada en el evento. Open source, licencia MIT.';
const shareImage = `${SITE_URL}wheel.png`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: `${BASE}/icon.svg`, type: 'image/svg+xml' } },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [{ url: shareImage, width: 1204, height: 983, alt: 'La rueda de OpenRuleta con doce participantes y la lista al costado.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      className={montserrat.variable}
      // the head script and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body className="bg-surface font-sans text-ink antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
