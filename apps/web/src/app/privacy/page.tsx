import { LegalPage } from '@/components/site/LegalPage';
import { LEGAL_UPDATED, PRIVACY_SECTIONS } from '@/lib/content/legal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'What WTFearB collects when you visit or contact us, why, where it is kept and your rights.',
  alternates: { canonical: '/privacy' },
};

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
