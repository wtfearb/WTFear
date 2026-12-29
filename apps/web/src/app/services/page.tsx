import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { PageHead, Stages, two } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { BRAND_NAME_FAQ } from '@/lib/brand';
import { SERVICE_GROUPS } from '@/lib/content/services-catalog';
import { generateFaqJsonLd, generateServicesJsonLd } from '@/lib/schema/json-ld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Services: AI automation, apps, websites, support',
  description:
    'Websites, apps, MVPs, management systems, AI automation, search and AI visibility, and support after launch, from WTFearB in Hyderabad.',
  path: '/services',
  ogSlug: 'services',
});

const SERVICES_FAQ = [
  {
    question: 'Which service do I need?',
    answer:
      'You do not have to know. Leave your number and tell us the problem in a sentence; we will suggest the right starting point on the first call.',
  },
  {
    question: 'Can you work with what I already have?',
    answer:
      'Yes. Many projects start from an existing site, app or spreadsheet. We review it first and keep what works.',
  },
  {
    question: 'Do you only work with companies?',
    answer:
      'No. We also build for individuals: personal websites, portfolios, booking pages and small apps.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Maintenance and improvement is part of how we work. We can look after updates, fixes and new features for as long as you need.',
  },
];

/** Services hub "Look into your what if" (REQUIREMENTS section 6.2). */
export default function ServicesPage(): React.ReactElement {
  const jsonLd = generateServicesJsonLd();
  const faqJsonLd = generateFaqJsonLd([BRAND_NAME_FAQ, ...SERVICES_FAQ]);

  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead label="(Solutions)" lines={['Look into', 'your *what if*']}>
          <p>
            Pick the part that&rsquo;s costing you customers or time. Each service says what it
            fixes, what you get and how to start. Most businesses begin with one and add the rest
            later.
          </p>
          <nav aria-label="Service groups" className="lv-jump">
            {SERVICE_GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`}>
                {g.name}
              </a>
            ))}
          </nav>
        </PageHead>

        {SERVICE_GROUPS.map((group, g) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="lv-group lv-in"
          >
            <div>
              <p className="lv-label">{`(${two(g + 1)}/${two(SERVICE_GROUPS.length)})`}</p>
              <Lines id={`${group.id}-title`} size="md" lines={[group.name]} />
              <p className="lv-lede">{group.summary}</p>
            </div>
            <ul>
              {group.services.map((svc) => (
                <li key={svc.name}>
                  <h3 className="lv-sm">{svc.name}</h3>
                  <p className="lv-serif">{svc.problem}</p>
                  <dl>
                    <dt>You get</dt>
                    <dd>{svc.whatYouGet}</dd>
                    <dt>First step</dt>
                    <dd>{svc.firstStep}</dd>
                  </dl>
                  <div className="lv-go">
                    <DiscussButton
                      source={`services-${group.id}`}
                      domains={[svc.domain]}
                      variant="outline"
                      className="btn-sm"
                      label="Ask about this"
                    />
                    {svc.page ? (
                      <Link href={svc.page} className="lv-link">
                        Service details <span aria-hidden="true">↗</span>
                        <span className="visually-hidden">: {svc.name}</span>
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="lv-in lv-other">
          Not on the list? Ask anyway: leave your number and we will write to you.
        </p>

        <Stages label="How it runs" />

        <Faq items={[BRAND_NAME_FAQ, ...SERVICES_FAQ]} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

        <FinalCall source="services-final" />
      </main>
      <Footer />
    </>
  );
}
