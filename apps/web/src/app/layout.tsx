import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { TelemetryTracker } from '@/components/TelemetryTracker';
import { ConsentBanner } from '@/components/site/ConsentBanner';
import { DiscussProvider } from '@/components/site/DiscussProvider';
import { generateRootJsonLd } from '@/lib/schema/json-ld';
import { BING_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION, SITE_URL } from '@/lib/site-config';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// The pre-redesign site's type, which falcon chose to keep (2026-12-22): Inter for
// headings and body, JetBrains Mono for labels.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const SITE_TITLE = 'WTFearB: digital and tech services that help businesses grow';
const SITE_DESCRIPTION =
  'WTFearB (What The Fear Brains) is a business development partner based in Hyderabad, India. We help businesses grow with the digital and tech services they need, wherever they are, and keep them running after launch.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | WTFearB',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'WTFearB',
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
    other: { 'msvalidate.01': BING_SITE_VERIFICATION },
  },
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} overflow-x-clip`}>
      <head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </head>
      <body className="min-h-screen overflow-x-clip antialiased selection:bg-[var(--color-accent-signal)] selection:text-white">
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
