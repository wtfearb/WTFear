import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines, cased } from '@/components/live/Lines';
import { Next, PageHead, at, two } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { SERVICE_WHAT_IF } from '@/lib/content/live';
import { HOW_WE_WORK, SERVICE_PAGES, SERVICE_PAGES_BY_SLUG } from '@/lib/content/service-pages';
import { shareImage } from '@/lib/og/og-registry';
import { generateServicePageJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL, WHATSAPP_URL } from '@/lib/site-config';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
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
      images: [{ url: shareImage(slug), width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.metaDescription,
      images: [shareImage(slug)],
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
            crumb={{ to: 'Solutions', href: '/services', here: page.name }}
            lines={[page.h1]}
          >
            <p>{page.lead}</p>
            <div className="lv-go">
              <DiscussButton source={`service-${page.slug}`} domains={domains} />
              <a
                className="lv-btn lv-btn-line"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>
            </div>
          </PageHead>

          <section className="lv-in lv-whatif" aria-label="The question behind it">
            <p>
              <em>{SERVICE_WHAT_IF[page.slug]}</em>
            </p>
            <p className="lv-label">
              By WTFearB · Updated <time dateTime={page.updated}>{updatedLabel}</time>
            </p>
          </section>

          <section aria-label="Fit and deliverables" className="lv-in lv-fit">
            <div>
              <h2 className="lv-sm">{page.goodFitHeading}</h2>
              <ul className="lv-ticks">
                {page.goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="lv-dark">
              <h2 className="lv-sm">What you get</h2>
              <ol>
                {page.whatYouGet.map((item, i) => (
                  <li key={item}>
                    <small aria-hidden="true">{two(i + 1)}</small>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section aria-labelledby="service-process" className="lv-in lv-sec">
            <div className="lv-head">
              <Lines id="service-process" size="md" lines={['From questions', 'to *solutions*']} />
              <p>The same five steps every time, so you always know what comes next.</p>
            </div>
            <ol className="lv-four lv-five">
              {HOW_WE_WORK.map((s, i) => (
                <li key={s.step} data-rise="" style={at(i)}>
                  <small>{two(i + 1)}</small>
                  <h3 className="lv-xs">{s.step}</h3>
                  <p>{s.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {page.clientExample || page.ownProducts.length > 0 ? (
            <section className="lv-dark lv-sheet lv-proof" aria-labelledby="proof-title">
              <div className="lv-in">
                <div className="lv-head">
                  <Lines id="proof-title" size="md" lines={['Already', '*built*']} />
                  <p>
                    Client work is marked as client work. Our own products are built and run by us
                    and are not client projects.
                  </p>
                </div>
                <ul>
                  {page.clientExample ? (
                    <li>
                      <Link href={page.clientExample.href}>
                        <span className="lv-tag lv-tag-hot">Client work</span>
                        <h3>{cased(page.clientExample.name)}</h3>
                        <p>{page.clientExample.what}</p>
                        <b>
                          See how it works <span aria-hidden="true">→</span>
                        </b>
                      </Link>
                    </li>
                  ) : null}
                  {page.ownProducts.map((p) => (
                    <li key={p.name}>
                      {p.demoUrl ? (
                        <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                          <span className="lv-tag">Our product</span>
                          <h3>{cased(p.name)}</h3>
                          <p>{p.what}</p>
                          <b>
                            {p.projectPath === '/' ? 'Visit' : 'Try the live demo'}{' '}
                            <span aria-hidden="true">↗</span>
                            <span className="visually-hidden"> (opens in a new tab)</span>
                          </b>
                        </a>
                      ) : (
                        <Link href={p.projectPath}>
                          <span className="lv-tag">Our product</span>
                          <h3>{cased(p.name)}</h3>
                          <p>{p.what}</p>
                          <b>
                            See it in our work <span aria-hidden="true">→</span>
                          </b>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          <Faq items={page.faq} />

          <Next
            label="Other solutions"
            links={[
              ...otherServices.map((s) => ({ name: s.h1, href: `/services/${s.slug}` })),
              { name: 'All solutions', href: '/services' },
            ]}
          />
        </article>
        <FinalCall source={`service-${page.slug}-final`} />
      </main>
      <Footer />
    </>
  );
}
