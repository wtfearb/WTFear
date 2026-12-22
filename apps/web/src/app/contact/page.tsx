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
    <>
      <Header />
      <main id="main-content">
        <section className="page-head" aria-label="Discuss your what if">
          <div className="wrap contact-grid">
            <div>
              <span className="badge">Contact</span>
              <div className="form-card" style={{ marginTop: 20 }}>
                <DiscussForm source="contact-page" headingLevel="h1" titleId="contact-form-title" />
              </div>
            </div>
            <aside aria-labelledby="channels-title">
              <h2 id="channels-title" className="h3" style={{ margin: '52px 0 16px' }}>
                Or reach us directly
              </h2>
              <dl className="ways">
                {CHANNELS.map((c) => (
                  <div key={c.label}>
                    <dt>{c.label}</dt>
                    <dd>
                      <a
                        href={c.href}
                        {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {c.value}
                      </a>
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>Phone and hours</dt>
                  <dd>
                    <span>[to confirm: phone line and working hours]</span>
                  </dd>
                </div>
              </dl>
              <p className="reply">Serves Hyderabad, India.</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
