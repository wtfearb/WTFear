import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ['@wtfear/contracts'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.wtfearb.tech',
      },
      {
        protocol: 'https',
        hostname: 'wtfearb.tech',
      },
    ],
  },
  async redirects() {
    return [
      // Redesign (docs/REQUIREMENTS.md 8.4): old addresses move permanently.
      { source: '/projects', destination: '/work', permanent: true },
      { source: '/projects/bangaru-vakili', destination: '/work/bangaru-vakili', permanent: true },
      { source: '/projects/instaauto', destination: '/work/instaauto', permanent: true },
      // In-house builds have no story page; their row on /work has the demo and code links.
      { source: '/projects/:slug', destination: '/work', permanent: true },
      { source: '/playbooks', destination: '/insights', permanent: true },
      { source: '/playbooks/:slug', destination: '/insights/:slug', permanent: true },
      { source: '/audit', destination: '/contact', permanent: true },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'wtfearb.tech',
          },
        ],
        destination: 'https://www.wtfearb.tech/:path*',
        permanent: true,
      },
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
    ];
  },
};

export default nextConfig;
