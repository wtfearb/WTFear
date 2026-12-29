import { Drawing } from '@/components/blueprints/Drawing';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { Next, PageHead, two } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { formatReviewedDate } from '@/lib/content/aeo-catalog';
import { shareImage } from '@/lib/og/og-registry';
import { generateBlueprintJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL } from '@/lib/site-config';
import { BLUEPRINT_CATALOG, type BlueprintId } from '@/lib/state/blueprints-machine';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams(): { slug: BlueprintId }[] {
  return BLUEPRINT_CATALOG.map((bp) => ({ slug: bp.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blueprint = BLUEPRINT_CATALOG.find((b) => b.id === slug);
  if (!blueprint) return {};

  const canonicalUrl = `${SITE_URL}/blueprints/${blueprint.id}`;
  const ogImageUrl = `${SITE_URL}${shareImage(blueprint.id)}`;

  const cleanSummary =
    blueprint.summary.length > 150 ? `${blueprint.summary.slice(0, 147)}...` : blueprint.summary;

  return {
    title: blueprint.title,
    description: cleanSummary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: blueprint.title,
      description: cleanSummary,
      url: canonicalUrl,
      siteName: 'WTFearB',
      type: 'article',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: blueprint.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: blueprint.title,
      description: cleanSummary,
      images: [ogImageUrl],
    },
  };
}

export default async function BlueprintPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blueprint = BLUEPRINT_CATALOG.find((b) => b.id === slug);

  if (!blueprint) {
    notFound();
  }

  const jsonLd = generateBlueprintJsonLd(blueprint);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blueprints',
        item: `${SITE_URL}/blueprints`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: blueprint.title,
        item: `${SITE_URL}/blueprints/${blueprint.id}`,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      <Header />
      <main id="main-content">
        <article>
          <PageHead
            long
            crumb={{ to: 'Blueprints', href: '/blueprints', here: blueprint.title }}
            lines={[blueprint.title]}
          >
            <p>{blueprint.summary}</p>
            <p className="lv-label">
              By WTFearB · Updated{' '}
              <time dateTime={blueprint.updated}>{formatReviewedDate(blueprint.updated)}</time>
            </p>
            <DiscussButton source={`blueprint:${blueprint.id}`} size="lg" />
          </PageHead>

          <div className="lv-draw lv-dark lv-sheet">
            <div className="lv-in">
              <section aria-labelledby="problem-title">
                <div>
                  <p className="lv-label">{blueprint.badge}</p>
                  <h2 id="problem-title" className="lv-md">
                    The problem <em>it solves</em>
                  </h2>
                  <p>{blueprint.problemStatement}</p>
                  <p>
                    Built and tested in-house as a reference. Timelines and ownership terms are
                    agreed in writing for each project.
                  </p>
                </div>
                <Drawing blueprint={blueprint} />
              </section>
            </div>
          </div>

          <section className="lv-in lv-sec lv-made" aria-labelledby="steps-title">
            <div className="lv-head">
              <Lines id="steps-title" size="md" lines={['Step by *step*']} />
              <p>What each part must do before the next one may start.</p>
            </div>
            <ol>
              {blueprint.checklist.map((step) => (
                <li key={step.stepIndex} data-rise="">
                  <small>{two(Number(step.stepIndex))}</small>
                  <h3 className="lv-xs">{step.title}</h3>
                  <p>
                    {step.specification}
                    {step.latencyTarget ? (
                      <span className="lv-label"> Target: {step.latencyTarget}</span>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
            <ul className="lv-tags" aria-label="Technology stack">
              {blueprint.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <Next
            label="Other blueprints"
            links={[
              ...BLUEPRINT_CATALOG.filter((b) => b.id !== blueprint.id).map((b) => ({
                name: b.title,
                href: `/blueprints/${b.id}`,
              })),
              { name: 'All blueprints', href: '/blueprints' },
            ]}
          />
        </article>
        <FinalCall source={`blueprint-${blueprint.id}-final`} />
      </main>
      <Footer />
    </>
  );
}
