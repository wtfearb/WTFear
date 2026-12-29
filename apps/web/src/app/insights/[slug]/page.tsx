import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Ask, Next, PageHead, Reader, slugify } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { PLAYBOOKS, PLAYBOOKS_LIST, formatReviewedDate } from '@/lib/content/aeo-catalog';
import { shareImage } from '@/lib/og/og-registry';
import { generateTechArticleJsonLd } from '@/lib/schema/json-ld';
import { BOOKING_LABEL, SITE_URL, bookingUrlFor } from '@/lib/site-config';
import type { Metadata } from 'next';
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

  const ogImageUrl = `${SITE_URL}${shareImage(slug)}`;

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
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own content, with < escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main id="main-content">
        <article>
          <PageHead
            long
            crumb={{ to: 'Insights', href: '/insights', here: playbook.shortTitle }}
            lines={[playbook.title]}
          >
            <p>{playbook.summary}</p>
            <p className="lv-label">
              For {playbook.forWho}
              <br />
              By WTFearB · Updated{' '}
              <time dateTime={playbook.updated}>{formatReviewedDate(playbook.updated)}</time>
            </p>
          </PageHead>

          <Reader parts={['Short answer', ...playbook.sections.map((x) => x.heading)]}>
            <section id="short-answer" className="lv-hot lv-answer">
              <p className="lv-label">Short answer</p>
              <h2 className="lv-sm">{playbook.questionHeading}</h2>
              <p>{playbook.answerFirst}</p>
            </section>
            {playbook.sections.map((sec) => (
              <section key={sec.heading} id={slugify(sec.heading)}>
                <h2 className="lv-xs">{sec.heading}</h2>
                <p>{sec.content}</p>
                {sec.codeSnippet ? (
                  // biome-ignore lint/a11y/noNoninteractiveTabindex: long lines scroll sideways
                  <pre tabIndex={0}>
                    <code>{sec.codeSnippet}</code>
                  </pre>
                ) : null}
              </section>
            ))}
            <ul className="lv-tags" aria-label="Stack">
              {playbook.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reader>

          <Ask lines={['Want help', '*applying* this?']}>
            <p>
              Tell us what you have and what is going wrong. Every project is priced by its scope
              and agreed on a call before any work starts.
            </p>
            <div className="lv-go">
              <DiscussButton source={`insight-${playbook.slug}`} size="lg" variant="ink" />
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
            label="Other guides"
            links={others.map((p) => ({ name: p.shortTitle, href: `/insights/${p.slug}` }))}
          />
        </article>
        <FinalCall source={`insight-${playbook.slug}-final`} />
      </main>
      <Footer />
    </>
  );
}
