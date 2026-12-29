import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines, cased } from '@/components/live/Lines';
import { Ask, Crumb, Next } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { COMPARISONS, COMPARISON_LIST, formatReviewedDate } from '@/lib/content/aeo-catalog';
import { sides } from '@/lib/content/sides';
import { shareImage } from '@/lib/og/og-registry';
import { generateTechArticleJsonLd } from '@/lib/schema/json-ld';
import { BOOKING_LABEL, SITE_URL, bookingUrlFor } from '@/lib/site-config';
import type { Metadata } from 'next';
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

  const ogImageUrl = `${SITE_URL}${shareImage(slug)}`;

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

  const [a, b] = sides(comp.title);

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own content, with < escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main id="main-content">
        <article>
          <header className="lv-in lv-vs">
            <Crumb to="Comparisons" href="/compare" here={comp.shortTitle} />
            <h1>
              <span className="lv-hot">{a}</span> <em>or</em> <span className="lv-dark">{b}</span>
            </h1>
            <div className="lv-top-say">
              <p>{comp.subtitle}</p>
              <p className="lv-label">
                By WTFearB · Updated{' '}
                <time dateTime={comp.updated}>{formatReviewedDate(comp.updated)}</time>
              </p>
            </div>
          </header>

          <section aria-labelledby="short-answer" className="lv-in lv-sec lv-verdict">
            <h2 id="short-answer" className="lv-sm">
              {cased(comp.questionHeading)}
            </h2>
            <div>
              <p>{comp.answerFirst}</p>
              <p className="lv-lede">
                <b>In short:</b> {comp.inShort}
              </p>
            </div>
          </section>

          <section aria-labelledby="side-by-side" className="lv-in lv-sec">
            <div className="lv-head">
              <Lines id="side-by-side" size="md" lines={['Side *by* side']} />
              <p>What really changes, one line at a time.</p>
            </div>
            <ul className="lv-board">
              <li aria-hidden="true">
                <span />
                <b>WTFearB</b>
                <b>{comp.comparisonTarget}</b>
              </li>
              {comp.tableRows.map((row) => (
                <li key={row.dimension} data-rise="">
                  <h3>{row.dimension}</h3>
                  <div>
                    <p className="lv-label">WTFearB</p>
                    <p>{row.wtfearApproach}</p>
                  </div>
                  <div>
                    <p className="lv-label">{comp.comparisonTarget}</p>
                    <p>{row.alternativeApproach}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <Ask lines={['Not sure', 'which *fits?*']}>
            <p>
              Tell us what you are trying to do. We will say honestly which option fits, even if it
              is not us. The first call is free, and you see the price before any work starts.
            </p>
            <div className="lv-go">
              <DiscussButton source={`compare-${comp.slug}`} variant="ink" />
              <a
                className="lv-btn lv-btn-line"
                href={bookingUrlFor()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BOOKING_LABEL}
              </a>
            </div>
          </Ask>

          <Next
            label="Other comparisons"
            links={others.map((c) => ({ name: c.shortTitle, href: `/compare/${c.slug}` }))}
          />
        </article>
        <FinalCall source={`compare-${comp.slug}-final`} />
      </main>
      <Footer />
    </>
  );
}
