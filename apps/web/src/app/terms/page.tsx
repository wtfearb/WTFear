import { LegalPage } from '@/components/site/LegalPage';
import { LEGAL_UPDATED, TERMS_SECTIONS } from '@/lib/content/legal';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description:
    'The terms for using www.wtfearb.tech. Project work is covered by a separate written agreement.',
  path: '/terms',
  ogSlug: 'home',
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated={LEGAL_UPDATED}
      intro="The rules for using this website. Any project we do together is covered by its own written agreement."
      sections={TERMS_SECTIONS}
    />
  );
}
