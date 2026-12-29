import { shareImage } from '@/lib/og/og-registry';
import type { Metadata } from 'next';

/**
 * Page metadata with matching Open Graph and Twitter cards, so a shared page
 * never falls back to the homepage card set in app/layout.tsx.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogSlug,
}: {
  title: string;
  description: string;
  path: string;
  ogSlug: string;
}): Metadata {
  const fullTitle = `${title} | WTFearB`;
  const image = shareImage(ogSlug);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: 'WTFearB',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
