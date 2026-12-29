import { LegalPage } from '@/components/site/LegalPage';
import { LEGAL_UPDATED, PRIVACY_SECTIONS } from '@/lib/content/legal';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What WTFearB collects when you visit or contact us, why, where it is kept and your rights.',
  path: '/privacy',
  ogSlug: 'privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={LEGAL_UPDATED}
      intro="In plain words: what we collect when you visit this site or contact us, why, where it is kept and what you can ask us to do with it."
      sections={PRIVACY_SECTIONS}
    />
  );
}
