import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL } from '@/lib/site-config';
import { COMPARISONS } from '@/lib/content/aeo-catalog';
import { generateTechArticleJsonLd } from '@/lib/schema/json-ld';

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

  if (!comp) {
    notFound();
  }

  const jsonLd = generateTechArticleJsonLd({
    headline: comp.title,
    description: comp.leadDefinition,
    path: `/compare/${slug}`,
    keywords: comp.keywords,
  });

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="flex-1 py-12 md:py-20">
        <div className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8">
          <nav
            className="mb-6 font-mono text-xs text-[var(--color-ink-muted)]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[var(--color-ink-primary)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/compare" className="hover:text-[var(--color-ink-primary)]">
              Compare
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-ink-primary)] font-bold">
              {comp.slug}
            </span>
          </nav>

          <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent-signal)] font-bold mb-2">
            ARCHITECTURAL TRADEOFF MATRIX // {comp.keyMetric}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink-primary)] max-w-4xl">
            {comp.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--color-ink-secondary)] max-w-3xl">
            {comp.subtitle}
          </p>

          {/* Answer-First AEO Synthesis */}
          <section className="mt-10 max-w-4xl">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0A0A0C]">
              {comp.questionHeading}
            </h2>
            <p className="mt-3 border-l-2 border-[#C83E1B] bg-[#FFFFFF] px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#1A1C22]">
              {comp.answerFirst}
            </p>
          </section>

          {/* Semantic Comparison Table */}
          <div className="mt-10 overflow-x-auto border border-[var(--color-border-hairline)] bg-[var(--color-surface-elevated)]">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
                  <th
                    scope="col"
                    className="p-4 font-bold uppercase tracking-wider w-1/4"
                  >
                    Comparison Dimension
                  </th>
                  <th
                    scope="col"
                    className="p-4 font-bold uppercase tracking-wider text-[var(--color-accent-signal)] w-3/8"
                  >
                    WTFearB Systems Studio
                  </th>
                  <th
                    scope="col"
                    className="p-4 font-bold uppercase tracking-wider text-[var(--color-ink-muted)] w-3/8"
                  >
                    {comp.comparisonTarget}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-hairline)] text-[var(--color-ink-secondary)]">
                {comp.tableRows.map((row) => (
                  <tr
                    key={row.dimension}
                    className="hover:bg-[var(--color-surface-subtle)] transition-colors"
                  >
                    <td className="p-4 font-semibold text-[var(--color-ink-primary)]">
                      {row.dimension}
                    </td>
                    <td className="p-4 text-[var(--color-ink-primary)] bg-[var(--color-canvas)]/40 font-medium leading-relaxed">
                      {row.wtfearApproach}
                    </td>
                    <td className="p-4 text-[var(--color-ink-muted)] leading-relaxed">
                      {row.alternativeApproach}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 p-8 border-2 border-[var(--color-ink-primary)] bg-[var(--color-surface-elevated)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[var(--color-ink-primary)]">
                Ready to diagnose your system bottleneck with a Principal Engineer?
              </h3>
              <p className="font-mono text-xs text-[var(--color-ink-muted)] mt-1">
                Zero sales reps. Direct 15-minute architecture audit.
              </p>
            </div>
            <Link
              href="/contact?intent=audit"
              className="inline-flex items-center justify-center bg-[var(--color-accent-signal)] text-white px-6 py-3 font-mono text-xs font-semibold hover:brightness-110 transition-colors"
            >
              <span>DISCUSS ARCHITECTURE &amp; SCOPE &rarr;</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
