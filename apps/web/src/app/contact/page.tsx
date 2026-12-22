import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussForm } from '@/components/site/DiscussForm';
import { pageMetadata } from '@/lib/seo/page-metadata';
import {
  BOOKING_LABEL,
  BOOKING_URL,
  LINKEDIN_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  X_URL,
} from '@/lib/site-config';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Contact: discuss your what if',
  description:
    'Tell WTFearB what your what if is about and send it on WhatsApp or by email, or book a 30-minute call. Hyderabad, India.',
  path: '/contact',
  ogSlug: 'contact',
});

const CHANNELS: readonly {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external?: boolean;
}[] = [
  { label: 'WhatsApp', value: WHATSAPP_NUMBER_DISPLAY, href: WHATSAPP_URL, external: true },
  { label: 'New projects', value: STUDIO_EMAIL, href: `mailto:${STUDIO_EMAIL}` },
  { label: 'Support', value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  { label: 'Book a call', value: BOOKING_LABEL, href: BOOKING_URL, external: true },
  { label: 'LinkedIn', value: 'WTFearB', href: LINKEDIN_URL, external: true },
  { label: 'X', value: '@wtfearb', href: X_URL, external: true },
];

/** Contact opens with the popup's content inline (REQUIREMENTS 6.8). */
export default function ContactPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1">
        <section aria-label="Discuss your what if" className="pb-20 pt-14 md:pt-24">
          <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div>
              <p className="eyebrow m-0 mb-4">Contact</p>
              <DiscussForm source="contact-page" headingLevel="h1" titleId="contact-form-title" />
            </div>
            <aside aria-labelledby="channels-title" className="lg:pt-10">
              <h2 id="channels-title" className="display-md m-0">
                Or reach us directly
              </h2>
              <dl className="m-0 mt-8 flex flex-col">
                {CHANNELS.map((c) => (
                  <div
                    key={c.label}
                    className="flex flex-col gap-1 border-t border-[var(--color-rule-strong)] py-4"
                  >
                    <dt className="text-[0.9375rem] font-bold text-[var(--color-body)]">
                      {c.label}
                    </dt>
                    <dd className="m-0 text-[1.125rem] font-semibold">
                      <a
                        href={c.href}
                        className="link-underline ring-brand"
                        {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {c.value}
                      </a>
                    </dd>
                  </div>
                ))}
                <div className="flex flex-col gap-1 border-y border-[var(--color-rule-strong)] py-4">
                  <dt className="text-[0.9375rem] font-bold text-[var(--color-body)]">
                    Phone and hours
                  </dt>
                  <dd className="m-0 text-[1.0625rem] text-[var(--color-body)]">
                    [to confirm: phone line and working hours]
                  </dd>
                </div>
              </dl>
              <p className="prose-body m-0 mt-6">Hyderabad, India.</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
