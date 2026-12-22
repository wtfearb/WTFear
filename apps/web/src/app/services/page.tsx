import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import { Illus } from '@/components/site/Illus';
import { ProcessStages } from '@/components/site/ProcessStages';
import { BRAND_NAME_FAQ } from '@/lib/brand';
import { PROCESS } from '@/lib/content/home';
import { OTHER_CATEGORIES_PLACEHOLDER, SERVICE_GROUPS } from '@/lib/content/services-catalog';
import type { IllusKey } from '@/lib/illus';
import { generateFaqJsonLd, generateServicesJsonLd } from '@/lib/schema/json-ld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Services: AI automation, apps, websites and support',
  description:
    'Look into your what if: websites, apps, MVPs, prototypes, management systems, AI automation and agents, white-label and SaaS products, search and AI visibility, and support after launch.',
  path: '/services',
  ogSlug: 'services',
});

const SERVICES_FAQ = [
  {
    question: 'Which service do I need?',
    answer:
      'You do not have to know. Tell us the problem in a sentence and pick the closest area in the popup; we will suggest the right starting point on the first call.',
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

const GROUP_ILLUS: Readonly<Record<string, IllusKey>> = {
  build: 'code',
  automate: 'workflow',
  products: 'saas',
  'grow-visibility': 'search',
  support: 'maintain',
};

/** Services hub "Look into your what if" (REQUIREMENTS section 6.2). */
export default function ServicesPage(): React.ReactElement {
  const jsonLd = generateServicesJsonLd();
  const faqJsonLd = generateFaqJsonLd(SERVICES_FAQ);

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-head" aria-labelledby="services-title">
          <div className="wrap">
            <span className="badge">Services</span>
            <h1 id="services-title">
              Look into your what if<span className="q">?</span>
            </h1>
            <p className="lede">
              Pick the part that&rsquo;s costing you customers or time. Each service says what it
              fixes, what you get and how to start. Most businesses begin with one and add the rest
              later.
            </p>
            <nav aria-label="Service groups" className="jump">
              {SERVICE_GROUPS.map((g) => (
                <a key={g.id} href={`#${g.id}`}>
                  {g.name}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <div className="band white">
          <div className="wrap">
            {SERVICE_GROUPS.map((group) => (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-title`}
                className="svc"
              >
                <div>
                  <span className="badge">{group.name}</span>
                  <h2 id={`${group.id}-title`}>{group.summary}</h2>
                  <Illus name={GROUP_ILLUS[group.id] ?? 'plan'} />
                </div>
                <div className="svc-list">
                  {group.services.map((svc) => (
                    <article key={svc.name} className="svc-item">
                      <h3 className="h3">{svc.name}</h3>
                      <p className="pain">{svc.problem}</p>
                      <dl className="kv">
                        <dt>You get</dt>
                        <dd>{svc.whatYouGet}</dd>
                        <dt>First step</dt>
                        <dd>{svc.firstStep}</dd>
                      </dl>
                      <div className="actions">
                        <DiscussButton
                          source={`services-${group.id}`}
                          domains={[svc.domain]}
                          className="btn-sm"
                          label="Ask about this"
                        />
                        {svc.page ? (
                          <Link href={svc.page} className="mono-link">
                            Service details<span className="visually-hidden">: {svc.name}</span>
                          </Link>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
            <p className="svc-other">
              {OTHER_CATEGORIES_PLACEHOLDER}. Not on the list? Ask anyway: pick &ldquo;Something
              else&rdquo; in the popup.
            </p>
          </div>
        </div>

        <section className="band" aria-labelledby="flow-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">How a project runs</span>
                <h2 id="flow-title" className="h2">
                  {PROCESS.heading}
                </h2>
              </div>
              <p className="side-note">
                The same five steps for every service. Price and scope are agreed before work
                starts.
              </p>
            </div>
            <ProcessStages />
          </div>
        </section>

        <Faq items={[BRAND_NAME_FAQ, ...SERVICES_FAQ]} heading="Questions about our services." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

        <FinalCall source="services-final" />
      </main>
      <Footer />
    </>
  );
}
