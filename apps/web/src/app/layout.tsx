import { LogoSprite } from '@/components/layout/Logo';
import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { TelemetryTracker } from '@/components/TelemetryTracker';
import { Motion } from '@/components/live/Motion';
import { ConsentBanner } from '@/components/site/ConsentBanner';
import { DiscussProvider } from '@/components/site/DiscussProvider';
import { shareImage } from '@/lib/og/og-registry';
import { OPENING } from '@/lib/opening';
import { generateRootJsonLd } from '@/lib/schema/json-ld';
import { BING_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION, SITE_URL } from '@/lib/site-config';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// The live look (falcon, 2026-12-28): one tight heavy sans, one italic serif, mono for labels.
const display = Inter_Tight({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  display: 'swap',
  variable: '--font-instrument',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-jetbrains-mono',
});

const SITE_TITLE = 'WTFearB — Custom Software, AI Automation & Tech Partner';
const SITE_DESCRIPTION =
  'WTFearB (What The Fear Brains) helps businesses grow with websites, custom apps, AI automation and support after launch. Based in Hyderabad, India.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#faf8f5',
};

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
        url: shareImage('home'),
        width: 1200,
        height: 630,
        alt: 'WTFearB: make ‘what if’ work',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [shareImage('home')],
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

/** Runs before the first paint: turns the moving styles on, and skips the opening if it was seen. */
// Marks the page as able to move. If the rest of the script never arrives, everything shows as is.
const ON =
  "(function(c){c.add('lv-js');try{sessionStorage.getItem('lv-seen')&&c.add('lv-seen')}catch(e){}setTimeout(function(){c.contains('lv-on')||c.remove('lv-js')},5000)})(document.documentElement.classList)";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateRootJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${instrument.variable} ${jetbrainsMono.variable} overflow-x-clip`}
    >
      <head>
        <script>{ON}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </head>
      <body className="min-h-screen overflow-x-clip antialiased selection:bg-[var(--color-accent-signal)] selection:text-white">
        <DiscussProvider>
          <div className="lv-pre" aria-hidden="true" suppressHydrationWarning>
            <p>
              <span>WTFearB ©2026</span>
              <span>Loading what if</span>
            </p>
            <em suppressHydrationWarning>Ask.</em>
            <b suppressHydrationWarning>000</b>
            <i suppressHydrationWarning />
          </div>
          <script>{OPENING}</script>
          <TelemetryTracker />
          {children}
          <Motion />
          <ConsentBanner />
        </DiscussProvider>
        <Analytics />
        <SpeedInsights />
        <LogoSprite />
      </body>
    </html>
  );
}
