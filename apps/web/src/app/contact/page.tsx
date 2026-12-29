import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { PageHead, at, two } from '@/components/live/Parts';
import { DiscussForm } from '@/components/site/DiscussForm';
import { BRAND_LOCATION } from '@/lib/brand';
import { DISCUSS_REPLY_TIME } from '@/lib/content/discuss';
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
    'Leave your WhatsApp number or email and WTFearB will write to you, or message, call or book a 30-minute call. Hyderabad, India.',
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

const AFTER: readonly (readonly [string, string])[] = [
  ['We read it.', `You usually hear back within ${DISCUSS_REPLY_TIME}.`],
  ['We talk.', '30 minutes, free. We listen before we suggest anything.'],
  ['You decide.', 'You get a fixed scope and a price before any work starts.'],
];

/** Contact reads as a conversation: we ask, the form is the visitor's answer. It opens with the popup's content inline (REQUIREMENTS 6.8). */
export default function ContactPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead
          label="(Contact) — Hyderabad, India"
          lines={['Leave a number,', 'we’ll *reply*']}
        >
          <p>
            No brief needed. Tell us what is slowing your business down and we will ask the right
            questions.
          </p>
          <a className="lv-btn lv-btn-ink" href="#start">
            Leave your number <span aria-hidden="true">↓</span>
          </a>
        </PageHead>

        <section className="lv-in lv-talk" aria-label="Start a conversation">
          <div>
            <ul className="lv-said">
              <li data-rise="">Hi, you&rsquo;ve reached WTFearB.</li>
              <li data-rise="" style={at(2)}>
                What is the <em>what if</em> your business keeps putting off?
              </li>
              <li data-rise="" style={at(4)}>
                Leave your number or email. A person reads it, not a bot.
              </li>
            </ul>
            <ol className="lv-steps">
              {AFTER.map(([a, b], i) => (
                <li key={a}>
                  <small>{two(i + 1)}</small>
                  <span>
                    <b>{a}</b> {b}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lv-reply" id="start">
            <p className="lv-label">Your reply</p>
            <DiscussForm source="contact-page" headingLevel="h2" titleId="contact-form-title" />
          </div>
        </section>

        <section className="lv-dark lv-sheet lv-ways" aria-labelledby="channels-title">
          <div className="lv-in">
            <Lines id="channels-title" size="md" lines={['Or reach us', '*directly*']} />
            <ul>
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <small>{c.label}</small>
                    <b>{c.value}</b>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="lv-lede">
              We usually reply within {DISCUSS_REPLY_TIME}. {BRAND_LOCATION}.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
