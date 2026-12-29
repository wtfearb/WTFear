import { People } from '@/components/home/People';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { Manifesto, PageHead, at, two } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { BRAND_FULL_NAME, BRAND_LOCATION, BRAND_NAME } from '@/lib/brand';
import { HERO } from '@/lib/content/home';
import { generateAboutJsonLd } from '@/lib/schema/json-ld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import {
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/site-config';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'About WTFearB (What The Fear Brains)',
  description:
    'Why WTFearB (What The Fear Brains) exists: “what if” stops people starting and businesses scaling. We work with you to make it work. Hyderabad.',
  path: '/about',
  ogSlug: 'about',
});

const COUNT_ON: readonly {
  readonly title: string;
  readonly detail: string;
}[] = [
  {
    title: 'Plain words',
    detail: 'We explain options and trade-offs so a non-engineer can decide with confidence.',
  },
  {
    title: 'People stay in charge',
    detail: 'Automation does the repetitive work; a person approves what matters.',
  },
  {
    title: 'One team, end to end',
    detail: 'From the first conversation through launch and the support after it.',
  },
  {
    title: 'A documented handover',
    detail: 'The code, the data and the accounts are yours, with the documentation, in writing.',
  },
];

export default function AboutPage(): React.ReactElement {
  const jsonLd = generateAboutJsonLd();
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead
          label={`(About) \u2014 ${BRAND_NAME} is short for`}
          lines={['What the', '*fear* brains']}
        >
          <p>
            &ldquo;What if&rdquo; is the question that stops people from starting and stops
            businesses from scaling. Our agenda: make &lsquo;what if&rsquo; work. {HERO.agenda}
          </p>
          <DiscussButton source="about" />
        </PageHead>

        <section className="lv-sec lv-in" aria-label="Why we exist">
          <p className="lv-label">Why we exist</p>
          <Manifesto />
        </section>

        <People />

        <section className="lv-sec lv-in lv-ask" aria-labelledby="facts-title">
          <div>
            <p className="lv-label">At a glance</p>
            <h2 id="facts-title" className="lv-md">
              The facts <em>people check</em>
            </h2>
          </div>
          <div className="lv-facts">
            <dl className="facts-table">
              <div>
                <dt>Name</dt>
                <dd>
                  {BRAND_NAME}, short for {BRAND_FULL_NAME}
                </dd>
              </div>
              <div>
                <dt>Company name</dt>
                <dd>WTFearB</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>
                  {BRAND_LOCATION}, such as{' '}
                  <Link href="/work/bangaru-vakili">Bangaru Vakili in Nalgonda</Link>.
                </dd>
              </div>
              <div>
                <dt>Who we work with</dt>
                <dd>
                  Business owners, startup founders and individuals with a tech problem, most of
                  them not engineers.
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a> for new projects,{' '}
                  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> for support, WhatsApp{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="lv-hot lv-sec" aria-labelledby="count-title">
          <div className="lv-in">
            <div className="lv-head">
              <div>
                <p className="lv-label">How we treat your project</p>
                <Lines
                  id="count-title"
                  size="md"
                  lines={['The same care,', '*whatever* the size']}
                />
              </div>
            </div>
            <ul className="lv-four">
              {COUNT_ON.map((c, i) => (
                <li key={c.title} data-rise="" style={at(i)}>
                  <small>{two(i + 1)}</small>
                  <h3 className="lv-xs">{c.title}</h3>
                  <p>{c.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <FinalCall source="about-final" />
      </main>
      <Footer />
    </>
  );
}
