import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { COMPARISONS, COMPARISON_LIST, formatReviewedDate } from '@/lib/content/aeo-catalog';
import { generateTechArticleJsonLd } from '@/lib/schema/json-ld';
import { BOOKING_LABEL, SITE_URL, bookingUrlFor } from '@/lib/site-config';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return Object.keys(COMPARISONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comp = COMPARISONS[slug];
  if (!comp) return {};

  const ogImageUrl = `${SITE_URL}/api/og?slug=${encodeURIComponent(slug)}`;

  return {
    title: comp.shortTitle,
    description: comp.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/compare/${slug}`,
    },
    openGraph: {
      title: comp.shortTitle,
      description: comp.metaDescription,
      url: `${SITE_URL}/compare/${slug}`,
      siteName: 'WTFearB',
      type: 'article',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: comp.shortTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: comp.shortTitle,
      description: comp.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = COMPARISONS[slug];
  if (!comp) notFound();

  const jsonLd = generateTechArticleJsonLd({
    headline: comp.title,
    description: comp.leadDefinition,
    path: `/compare/${slug}`,
    keywords: comp.keywords,
    datePublished: comp.updated,
    dateModified: comp.updated,
    proficiencyLevel: 'Beginner',
    section: { name: 'Comparisons', path: '/compare' },
    breadcrumbName: comp.shortTitle,
  });
  const others = COMPARISON_LIST.filter((c) => c.slug !== comp.slug);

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
                    <Link href="/compare" className="link-underline ring-brand">
                      Comparisons
                    </Link>
                    <span aria-hidden="true"> /</span>
                  </li>
                  <li aria-current="page" className="text-[var(--color-ink)]">
                    {comp.shortTitle}
                  </li>
                </ol>
              </nav>
              <h1 className="display-xl m-0 max-w-[18ch]">{comp.title}</h1>
              <p className="lede m-0 mt-6 max-w-[52ch]">{comp.subtitle}</p>
              <p className="m-0 mt-4 text-[0.9375rem] text-[var(--color-body)]">
                By WTFearB · Updated{' '}
                <time dateTime={comp.updated}>{formatReviewedDate(comp.updated)}</time>
              </p>
            </div>
          </header>

          <section aria-labelledby="short-answer" className="section">
            <div className="wrap max-w-[64rem]">
              <h2 id="short-answer" className="display-md m-0">
                {comp.questionHeading}
              </h2>
              <p className="prose-body m-0 mt-5 max-w-[64ch] border-l-4 border-[var(--color-ink)] pl-5">
                {comp.answerFirst}
              </p>
              <p className="prose-body m-0 mt-5 max-w-[64ch]">
                <strong>In short:</strong> {comp.inShort}
              </p>
            </div>
          </section>

          <section aria-labelledby="side-by-side" className="section bg-[var(--color-mist)]">
            <div className="wrap">
              <h2 id="side-by-side" className="display-lg m-0">
                Side by side
              </h2>
              <ul className="m-0 mt-10 list-none p-0">
                {comp.tableRows.map((row) => (
                  <li
                    key={row.dimension}
                    className="grid grid-cols-1 gap-4 border-t border-[var(--color-rule-strong)] py-6 md:grid-cols-[1fr_2fr_2fr] md:gap-8"
                  >
                    <h3 className="m-0 text-[1.125rem] font-bold">{row.dimension}</h3>
                    <div>
                      <p className="eyebrow m-0">WTFearB</p>
                      <p className="prose-body m-0 mt-2">{row.wtfearApproach}</p>
                    </div>
                    <div>
                      <p className="eyebrow m-0">{comp.comparisonTarget}</p>
                      <p className="prose-body m-0 mt-2">{row.alternativeApproach}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="next-step" className="section">
            <div className="wrap flex flex-col items-start gap-6">
              <h2 id="next-step" className="display-md m-0 max-w-[24ch]">
                Not sure which fits your case?
              </h2>
              <p className="prose-body m-0 max-w-[56ch]">
                Tell us what you are trying to do. We will say honestly which option fits, even if
                it is not us. Every project is priced by its scope and agreed on a call.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <DiscussButton source={`compare-${comp.slug}`} size="lg" />
                <a
                  href={bookingUrlFor()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline ring-brand text-[1.0625rem] font-semibold"
                >
                  {BOOKING_LABEL}
                </a>
              </div>
            </div>
          </section>

          <nav aria-label="Other comparisons" className="pb-20">
            <div className="wrap">
              <h2 className="eyebrow m-0">Other comparisons</h2>
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-3 p-0">
                {others.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/compare/${c.slug}`}
                      className="ring-brand inline-flex min-h-[44px] items-center border border-[var(--color-rule-strong)] px-4 font-semibold hover:border-[var(--color-ink)]"
                    >
                      {c.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </article>
        <FinalCall source={`compare-${comp.slug}-final`} />
      </main>

      <Footer />
    </div>
  );
}
