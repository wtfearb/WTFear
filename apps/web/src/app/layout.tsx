import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { TelemetryTracker } from '@/components/TelemetryTracker';
import { ConsentBanner } from '@/components/site/ConsentBanner';
import { DiscussProvider } from '@/components/site/DiscussProvider';
import { generateRootJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL } from '@/lib/site-config';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// One variable family with a width axis for display and body (REQUIREMENTS section 2).
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const SITE_TITLE = 'WTFearB: AI automation, AI agents and custom software';
const SITE_DESCRIPTION =
  'WTFearB (What The Fear Brains) builds AI automations, AI agents, websites, apps, MVPs and management systems for businesses and founders, and keeps them running after launch. Hyderabad, India.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | WTFearB',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'WTFearB',
  authors: [{ name: 'WTFearB', url: SITE_URL }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'WTFearB',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/api/og?slug=home',
        width: 1200,
        height: 630,
        alt: 'WTFearB: make your what if work',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/api/og?slug=home'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/WTFB-light-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/WTFB-light-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/WTFB-light-180x180.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateRootJsonLd();

  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable} overflow-x-clip`}>
      <head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </head>
      <body className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink-primary)] antialiased selection:bg-[var(--color-accent-signal)] selection:text-white overflow-x-clip">
        <DiscussProvider>
          <TelemetryTracker />
          {children}
          <ConsentBanner />
        </DiscussProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
