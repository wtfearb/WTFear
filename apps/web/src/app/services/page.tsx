import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import { BRAND_NAME_FAQ } from '@/lib/brand';
import { ENGAGEMENT, PROCESS } from '@/lib/content/home';
import { OTHER_CATEGORIES_PLACEHOLDER, SERVICE_GROUPS } from '@/lib/content/services-catalog';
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

/** Services hub "Look into your what if" (REQUIREMENTS section 6.2). */
export default function ServicesPage(): React.ReactElement {
  const jsonLd = generateServicesJsonLd();
  const faqJsonLd = generateFaqJsonLd(SERVICES_FAQ);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1">
        <section aria-labelledby="services-title" className="pt-14 md:pt-24">
          <div className="wrap">
            <h1 id="services-title" className="display-xl m-0 max-w-[12ch]">
              Look into your what if.
            </h1>
            <p className="lede m-0 mt-6 max-w-[44ch]">
              Bring us a question about your business. We turn it into a working solution: built,
              launched and looked after.
            </p>
            <div className="mt-8">
              <DiscussButton source="services-hero" size="lg" />
            </div>
            <nav
              aria-label="Service groups"
              className="mt-14 border-t border-[var(--color-rule)] pt-6"
            >
              <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0 text-[1.0625rem] font-semibold">
                {SERVICE_GROUPS.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="link-underline ring-brand">
                      {g.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {SERVICE_GROUPS.map((group, gi) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className={`section scroll-mt-24 ${gi % 2 === 0 ? '' : 'bg-[var(--color-mist)]'}`}
          >
            <div className="wrap">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-16">
                <h2 id={`${group.id}-title`} className="display-lg m-0">
                  {group.name}
                </h2>
                <p className="lede m-0 text-[var(--color-body)]">{group.summary}</p>
              </div>
              <div className="mt-10 border-b border-[var(--color-rule-strong)]">
                {group.services.map((svc) => (
                  <article
                    key={svc.name}
                    className="grid grid-cols-1 gap-5 border-t border-[var(--color-rule-strong)] py-8 lg:grid-cols-[3fr_6fr_3fr] lg:gap-10"
                  >
                    <h3 className="m-0 text-[1.625rem] font-bold leading-tight tracking-[-0.015em]">
                      {svc.name}
                    </h3>
                    <dl className="m-0 grid grid-cols-1 gap-3 text-[1.0625rem] sm:grid-cols-[9rem_1fr]">
                      <dt className="font-bold">The problem</dt>
                      <dd className="m-0 text-[var(--color-body)]">{svc.problem}</dd>
                      <dt className="font-bold">What you get</dt>
                      <dd className="m-0 text-[var(--color-body)]">{svc.whatYouGet}</dd>
                      <dt className="font-bold">First step</dt>
                      <dd className="m-0 text-[var(--color-body)]">{svc.firstStep}</dd>
                    </dl>
                    <div className="flex flex-col items-start gap-3">
                      <DiscussButton
                        source={`services-${group.id}`}
                        domains={[svc.domain]}
                        variant="outline"
                        label="Discuss this"
                      />
                      {svc.page ? (
                        <Link
                          href={svc.page}
                          className="link-underline ring-brand text-[1rem] font-semibold"
                        >
                          More about {svc.name.toLowerCase()}
                        </Link>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section aria-labelledby="other-title" className="py-12">
          <div className="wrap border-l-4 border-[var(--color-rule-strong)] pl-5">
            <h2 id="other-title" className="m-0 text-[1.25rem] font-bold">
              Other important categories
            </h2>
            <p className="prose-body m-0 mt-2">
              {OTHER_CATEGORIES_PLACEHOLDER}. Not on the list? Ask anyway: pick &ldquo;Something
              else&rdquo; in the popup.
            </p>
          </div>
        </section>

        <section aria-labelledby="flow-title" className="section on-night">
          <div className="wrap">
            <h2 id="flow-title" className="display-lg m-0">
              {PROCESS.heading}
            </h2>
            <ol className="m-0 mt-12 grid list-none grid-cols-1 p-0 md:grid-cols-5">
              {PROCESS.stages.map((st, i) => (
                <li
                  key={st.name}
                  className="flex flex-col gap-2 border-t border-[#52525B] py-6 md:pr-5"
                >
                  <span className="text-[0.875rem] font-bold uppercase tracking-[0.08em] text-[#A1A1AA]">
                    Stage {i + 1}
                  </span>
                  <h3 className="m-0 text-[1.1875rem] font-bold">{st.name}</h3>
                  <p className="m-0 text-[1rem] text-[var(--color-night-body)]">
                    You get: {st.gets.toLowerCase()}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="engage-title" className="section">
          <div className="wrap">
            <h2 id="engage-title" className="display-lg m-0 max-w-[18ch]">
              {ENGAGEMENT.heading}
            </h2>
            <p className="lede m-0 mt-5 max-w-[40ch] text-[var(--color-body)]">
              {ENGAGEMENT.intro}
            </p>
            <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-2 lg:grid-cols-4">
              {ENGAGEMENT.options.map((o) => (
                <li
                  key={o.name}
                  className="flex flex-col gap-3 border-t-2 border-[var(--color-ink)] pb-8 pt-5"
                >
                  <h3 className="m-0 text-[1.3125rem] font-bold">{o.name}</h3>
                  <p className="prose-body m-0">{o.bestFor}</p>
                  <p className="m-0 text-[1rem] font-semibold">You get: {o.youGet.toLowerCase()}</p>
                </li>
              ))}
            </ul>
            <p className="prose-body m-0 mt-4 max-w-[60ch] border-l-4 border-[var(--color-rule-strong)] pl-4 text-[0.9375rem]">
              {ENGAGEMENT.priceNote}
            </p>
          </div>
        </section>

        <div className="border-t border-[var(--color-rule)]">
          <Faq items={[BRAND_NAME_FAQ, ...SERVICES_FAQ]} heading="Questions about our services" />
        </div>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <FinalCall source="services-final" />
      </main>
      <Footer />
    </div>
  );
}
