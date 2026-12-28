import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import { HOW_WE_WORK, SERVICE_PAGES, SERVICE_PAGES_BY_SLUG } from '@/lib/content/service-pages';
import { generateServicePageJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL, WHATSAPP_URL } from '@/lib/site-config';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

/** Lower-cases a service name for mid-sentence use, keeping acronyms such as AI, MVP and CRMs. */
function sentenceCaseName(name: string): string {
  return name
    .split(' ')
    .map((word, i) => (i === 0 && !/^[A-Z]{2,}/.test(word) ? word.toLowerCase() : word))
    .join(' ');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_PAGES_BY_SLUG[slug];
  if (!page) return {};
  const url = `${SITE_URL}/services/${slug}`;

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url,
      siteName: 'WTFearB',
      type: 'website',
      images: [{ url: '/api/og?slug=services', width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.metaDescription,
      images: ['/api/og?slug=services'],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = SERVICE_PAGES_BY_SLUG[slug];
  if (!page) notFound();

  const jsonLd = generateServicePageJsonLd(page);
  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== page.slug);

  const domains = [page.domain];
  const updatedLabel = new Date(`${page.updated}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own content, with < escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />

      <main id="main-content" className="flex-1">
        <article>
          <header className="bg-[var(--color-mist)] pt-10 pb-10 md:pt-16 md:pb-14">
            <div className="wrap">
              <nav aria-label="Breadcrumb" className="mb-10 text-[0.9375rem]">
                <ol className="m-0 flex list-none flex-wrap gap-2 p-0 text-[var(--color-body)]">
                  <li>
                    <Link href="/services" className="link-underline ring-brand">
                      Services
                    </Link>
                    <span aria-hidden="true"> /</span>
                  </li>
                  <li aria-current="page" className="text-[var(--color-ink)]">
                    {page.name}
                  </li>
                </ol>
              </nav>
              <h1 className="display-xl m-0 max-w-[16ch]">{page.h1}</h1>
              <p className="lede m-0 mt-6 max-w-[48ch]">{page.lead}</p>
              <p className="m-0 mt-4 text-[0.9375rem] text-[var(--color-body)]">
                By WTFearB · Updated <time dateTime={page.updated}>{updatedLabel}</time>
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <DiscussButton source={`service-${page.slug}`} domains={domains} size="lg" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline ring-brand text-[1.0625rem] font-semibold"
                >
                  Message us on WhatsApp
                </a>
              </div>
            </div>
          </header>

          <section aria-label="Fit and deliverables" className="section">
            <div className="wrap grid grid-cols-1 gap-12 md:grid-cols-2">
              <div className="border-t-2 border-[var(--color-ink)] pt-6">
                <h2 className="display-md m-0">{page.goodFitHeading}</h2>
                <ul className="prose-body m-0 mt-5 flex flex-col gap-3 pl-5">
                  {page.goodFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t-2 border-[var(--color-ink)] pt-6">
                <h2 className="display-md m-0">What you get</h2>
                <ul className="prose-body m-0 mt-5 flex flex-col gap-3 pl-5">
                  {page.whatYouGet.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section aria-labelledby="service-process" className="section on-night">
            <div className="wrap">
              <h2 id="service-process" className="display-lg m-0">
                From questions to solutions
              </h2>
              <ol className="m-0 mt-12 grid list-none grid-cols-1 p-0 md:grid-cols-2 lg:grid-cols-4">
                {HOW_WE_WORK.map((s, i) => (
                  <li
                    key={s.step}
                    className="flex flex-col gap-3 border-t border-[#52525B] py-6 md:pr-6"
                  >
                    <span className="text-[0.875rem] font-bold uppercase tracking-[0.08em] text-[#A1A1AA]">
                      Step {i + 1}
                    </span>
                    <h3 className="m-0 text-[1.25rem] font-bold">{s.step}</h3>
                    <p className="m-0 text-[1rem] leading-relaxed text-[var(--color-night-body)]">
                      {s.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {page.clientExample ? (
            <section aria-labelledby="client-example" className="section">
              <div className="wrap">
                <h2 id="client-example" className="display-lg m-0">
                  Running for a client
                </h2>
                <div className="mt-10 flex max-w-[60ch] flex-col gap-3 border-t border-[var(--color-rule-strong)] pt-6">
                  <span className="text-[0.875rem] font-bold">Client work</span>
                  <h3 className="m-0 text-[1.375rem] font-bold">{page.clientExample.name}</h3>
                  <p className="prose-body m-0">{page.clientExample.what}</p>
                  <Link
                    href={page.clientExample.href}
                    className="link-underline ring-brand self-start text-[1rem] font-semibold"
                  >
                    See how it works
                    <span className="sr-only"> for {page.clientExample.name}</span>
                  </Link>
                </div>
              </div>
            </section>
          ) : null}

          {page.ownProducts.length > 0 ? (
            <section aria-labelledby="own-products" className="section">
              <div className="wrap">
                <h2 id="own-products" className="display-lg m-0">
                  Built by us
                </h2>
                <p className="prose-body m-0 mt-4 max-w-[56ch]">
                  These are our own products, built and run by WTFearB. They are not client
                  projects.
                </p>
                <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2">
                  {page.ownProducts.map((p) => (
                    <li
                      key={p.name}
                      className="flex flex-col gap-3 border-t border-[var(--color-rule-strong)] py-6"
                    >
                      <span className="text-[0.875rem] font-bold">Our product</span>
                      <h3 className="m-0 text-[1.375rem] font-bold">{p.name}</h3>
                      <p className="prose-body m-0">{p.what}</p>
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline ring-brand text-[1rem] font-semibold"
                      >
                        {p.projectPath === '/' ? 'Visit' : 'Try the live demo'}
                        <span className="sr-only"> of {p.name} (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          <Faq
            items={page.faq}
            heading={`Questions about ${sentenceCaseName(page.name)}`}
            white={false}
          />

          <nav aria-label="Other services" className="pb-20">
            <div className="wrap">
              <h2 className="eyebrow m-0">Other services</h2>
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-3 p-0">
                {otherServices.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="ring-brand inline-flex min-h-[44px] items-center border border-[var(--color-rule-strong)] px-4 font-semibold hover:border-[var(--color-ink)]"
                    >
                      {s.h1}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services"
                    className="ring-brand inline-flex min-h-[44px] items-center border border-[var(--color-rule-strong)] px-4 font-semibold hover:border-[var(--color-ink)]"
                  >
                    All services
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </article>
        <FinalCall source={`service-${page.slug}-final`} />
      </main>

      <Footer />
    </div>
  );
}
