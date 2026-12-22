import { LegalPage } from '@/components/site/LegalPage';
import { COOKIE_SECTIONS, LEGAL_UPDATED } from '@/lib/content/legal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'What this site stores in your browser, what is optional and how to change your choice.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated={LEGAL_UPDATED}
      intro="What this site stores in your browser, and which parts you can turn off."
      sections={COOKIE_SECTIONS}
    />
  );
}
