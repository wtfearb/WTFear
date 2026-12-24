import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { PLAYBOOKS, PLAYBOOKS_LIST, formatReviewedDate } from '@/lib/content/aeo-catalog';
import { generateTechArticleJsonLd } from '@/lib/schema/json-ld';
import { BOOKING_LABEL, SITE_URL, bookingUrlFor } from '@/lib/site-config';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return Object.keys(PLAYBOOKS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const playbook = PLAYBOOKS[slug];
  if (!playbook) return {};

  const ogImageUrl = `${SITE_URL}/api/og?slug=${encodeURIComponent(slug)}`;

  return {
    title: playbook.shortTitle,
    description: playbook.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/insights/${slug}`,
    },
    openGraph: {
      title: playbook.shortTitle,
      description: playbook.metaDescription,
      url: `${SITE_URL}/insights/${slug}`,
      siteName: 'WTFearB',
      type: 'article',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: playbook.shortTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: playbook.shortTitle,
      description: playbook.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const playbook = PLAYBOOKS[slug];
  if (!playbook) notFound();

  const jsonLd = generateTechArticleJsonLd({
    headline: playbook.title,
    description: playbook.definitionLead,
    path: `/insights/${slug}`,
    keywords: playbook.keywords,
    datePublished: playbook.updated,
    dateModified: playbook.updated,
    section: { name: 'Insights', path: '/insights' },
    breadcrumbName: playbook.shortTitle,
  });
  const others = PLAYBOOKS_LIST.filter((p) => p.slug !== playbook.slug);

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
                    <Link href="/insights" className="link-underline ring-brand">
                      Insights
                    </Link>
                    <span aria-hidden="true"> /</span>
                  </li>
                  <li aria-current="page" className="text-[var(--color-ink)]">
                    {playbook.shortTitle}
                  </li>
                </ol>
              </nav>
              <p className="eyebrow m-0">Technical guide</p>
              <h1 className="display-lg m-0 mt-3 max-w-[22ch]">{playbook.title}</h1>
              <p className="lede m-0 mt-6 max-w-[52ch]">{playbook.summary}</p>
              <p className="m-0 mt-4 text-[0.9375rem] text-[var(--color-body)]">
                By WTFearB · Updated{' '}
                <time dateTime={playbook.updated}>{formatReviewedDate(playbook.updated)}</time>
              </p>
              <p className="m-0 mt-2 text-[0.9375rem] text-[var(--color-body)]">
                For: {playbook.forWho}
              </p>
            </div>
          </header>

          <section aria-labelledby="short-answer" className="section">
            <div className="wrap max-w-[64rem]">
              <h2 id="short-answer" className="display-md m-0">
                {playbook.questionHeading}
              </h2>
              <p className="prose-body m-0 mt-5 max-w-[64ch] border-l-4 border-[var(--color-ink)] pl-5">
                {playbook.answerFirst}
              </p>
            </div>
          </section>

          <div className="wrap max-w-[64rem] pb-16">
            {playbook.sections.map((sec) => (
              <section
                key={sec.heading}
                className="flex flex-col gap-4 border-t border-[var(--color-rule-strong)] py-8"
              >
                <h2 className="m-0 text-[1.5rem] font-bold leading-tight">{sec.heading}</h2>
                <p className="prose-body m-0 max-w-[64ch]">{sec.content}</p>
                {sec.codeSnippet ? (
                  <pre className="m-0 overflow-x-auto bg-[var(--color-ink)] p-5 font-mono text-[0.875rem] leading-relaxed text-[var(--color-paper)]">
                    <code>{sec.codeSnippet}</code>
                  </pre>
                ) : null}
              </section>
            ))}
            <p className="m-0 border-t border-[var(--color-rule-strong)] pt-6 text-[0.9375rem] text-[var(--color-body)]">
              Stack: {playbook.stack.join(' · ')}
            </p>
          </div>

          <section aria-labelledby="next-step" className="section bg-[var(--color-mist)]">
            <div className="wrap flex flex-col items-start gap-6">
              <h2 id="next-step" className="display-md m-0 max-w-[24ch]">
                Want help applying this to your system?
              </h2>
              <p className="prose-body m-0 max-w-[56ch]">
                Tell us what you have and what is going wrong. Every project is priced by its scope
                and agreed on a call before any work starts.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <DiscussButton source={`insight-${playbook.slug}`} size="lg" />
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

          <nav aria-label="Other guides" className="py-16">
            <div className="wrap">
              <h2 className="eyebrow m-0">Other guides</h2>
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-3 p-0">
                {others.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/insights/${p.slug}`}
                      className="ring-brand inline-flex min-h-[44px] items-center border border-[var(--color-rule-strong)] px-4 font-semibold hover:border-[var(--color-ink)]"
                    >
                      {p.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </article>
        <FinalCall source={`insight-${playbook.slug}-final`} />
      </main>

      <Footer />
    </div>
  );
}
