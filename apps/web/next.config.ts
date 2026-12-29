import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants';
import { WIDTHS, makePictures, version } from './src/lib/pictures';

const KEEP = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];

export const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ['@wtfear/contracts'],
  },
  // Every size is a ready-made file: nothing is resized while a visitor waits.
  env: { PICS_V: version(process.cwd()) },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/picture-loader.ts',
    imageSizes: WIDTHS.slice(0, 3),
    deviceSizes: WIDTHS.slice(3),
  },
  async rewrites() {
    return {
      // Browsers that can read AVIF get the smaller file at the same address.
      beforeFiles: [
        {
          source: '/pics/:path*/:width(\\d+).webp',
          has: [{ type: 'header', key: 'accept', value: '.*image/avif.*' }],
          destination: '/pics/:path*/:width.avif',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // Redesign (docs/REQUIREMENTS.md 8.4): old addresses move permanently.
      { source: '/projects', destination: '/work', permanent: true },
      { source: '/projects/bangaru-vakili', destination: '/work/bangaru-vakili', permanent: true },
      { source: '/projects/instaauto', destination: '/work/instaauto', permanent: true },
      // In-house builds have no story page; their row on /work has the demo and code links.
      { source: '/projects/:slug', destination: '/work', permanent: true },
      // The CRM is client work under its own name; the DM funnel is no longer shown.
      { source: '/work/wtfearb-crm', destination: '/work/crm-funnel', permanent: true },
      { source: '/og/wtfearb-crm.jpg', destination: '/og/crm-funnel.jpg', permanent: true },
      { source: '/work/dm-growth-funnel', destination: '/work', permanent: false },
      { source: '/playbooks', destination: '/insights', permanent: true },
      { source: '/playbooks/:slug', destination: '/insights/:slug', permanent: true },
      { source: '/audit', destination: '/contact', permanent: true },
      // "Solutions" is the menu label; the pages Google has indexed stay at /services.
      { source: '/solutions', destination: '/services', permanent: true },
      { source: '/solutions/:slug', destination: '/services/:slug', permanent: true },
      { source: '/services/agentic-ai', destination: '/services/ai-agents', permanent: true },
      // The site moved from wtfearb.tech to wtfearb.com (2026-12-23). Every old address,
      // with or without www, goes permanently to the same path on www.wtfearb.com.
      ...['wtfearb.tech', 'www.wtfearb.tech', 'wtfearb.com'].map((host) => ({
        source: '/:path*',
        has: [{ type: 'host' as const, value: host }],
        destination: 'https://www.wtfearb.com/:path*',
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
        ],
      },
      { source: '/pics/:path*', headers: [...KEEP, { key: 'Vary', value: 'Accept' }] },
      { source: '/work/motion/:path*', headers: KEEP },
    ];
  },
};

/** The sizes are made here, so they exist whichever command starts the build. */
export default async function config(phase: string): Promise<NextConfig> {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER)
    await makePictures(process.cwd());
  return nextConfig;
}
