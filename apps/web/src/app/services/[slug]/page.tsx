import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { HOW_WE_WORK, SERVICE_PAGES, SERVICE_PAGES_BY_SLUG } from '@/lib/content/service-pages';
import { generateServicePageJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL, STUDIO_EMAIL, WHATSAPP_URL } from '@/lib/site-config';
import type { Metadata } from 'next';
import Link from 'next/link';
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

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own content, with < escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />

      <main className="flex-1 py-12 md:py-20">
        <article className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8">
          <nav
            className="mb-6 font-mono text-xs text-[var(--color-ink-muted)]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[var(--color-ink-primary)]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <Link href="/services" className="hover:text-[var(--color-ink-primary)]">
              Services
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-bold text-[var(--color-ink-primary)]" aria-current="page">
              {page.h1}
            </span>
          </nav>

          <h1 className="max-w-4xl text-3xl font-bold tracking-tight sm:text-5xl">{page.h1}</h1>
          <p className="mt-5 max-w-3xl border-l-2 border-[var(--color-accent-signal)] pl-4 text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg">
            {page.lead}
          </p>

          <p className="mt-4 font-mono text-xs text-[var(--color-ink-muted)]">
            By WTFearB · Updated{' '}
            <time dateTime={page.updated}>
              {new Date(`${page.updated}T00:00:00Z`).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                timeZone: 'UTC',
              })}
            </time>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[var(--color-accent-signal)] px-6 py-3 font-mono text-xs font-semibold text-white transition-colors hover:brightness-110"
            >
              Discuss your what if
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-[var(--color-border-hairline)] px-6 py-3 font-mono text-xs font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-surface-subtle)]"
            >
              Message us on WhatsApp
            </a>
          </div>

          <section className="mt-14 grid gap-10 md:grid-cols-2" aria-label="Fit and deliverables">
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                {page.goodFitHeading}
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                {page.goodFit.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">What you get</h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                {page.whatYouGet.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-14" aria-labelledby="how-we-work">
            <h2 id="how-we-work" className="text-xl font-bold tracking-tight sm:text-2xl">
              From your question to a working solution
            </h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_WE_WORK.map((s, i) => (
                <li
                  key={s.step}
                  className="border border-[var(--color-border-hairline)] bg-[var(--color-surface-elevated)] p-5"
                >
                  <span className="font-mono text-xs text-[var(--color-accent-signal)]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1 font-bold">{s.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {s.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14" aria-labelledby="own-products">
            <h2 id="own-products" className="text-xl font-bold tracking-tight sm:text-2xl">
              Built by us
            </h2>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
              These are our own products, built and run by WTFearB. They are not client projects.
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {page.ownProducts.map((p) => (
                <li
                  key={p.name}
                  className="border border-[var(--color-border-hairline)] bg-[var(--color-surface-elevated)] p-5"
                >
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {p.what}
                  </p>
                  <div className="mt-3 flex gap-4 font-mono text-xs">
                    {p.projectPath !== '/' && (
                      <Link
                        href={p.projectPath}
                        className="text-[var(--color-accent-signal)] hover:underline"
                      >
                        How it is built
                      </Link>
                    )}
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-accent-signal)] hover:underline"
                    >
                      {p.projectPath === '/' ? 'Visit' : 'Live demo'}
                      <span className="sr-only"> of {p.name} (opens in a new tab)</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14" aria-labelledby="faq">
            <h2 id="faq" className="text-xl font-bold tracking-tight sm:text-2xl">
              Questions people ask about {page.name.toLowerCase()}
            </h2>
            <dl className="mt-5 divide-y divide-[var(--color-border-hairline)] border-y border-[var(--color-border-hairline)]">
              {page.faq.map((f) => (
                <div key={f.question} className="py-5">
                  <dt className="font-bold">{f.question}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                    {f.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-14 border-2 border-[var(--color-ink-primary)] bg-[var(--color-surface-elevated)] p-8">
            <h2 className="text-xl font-bold">Have a complex problem worth solving?</h2>
            <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
              Tell us your what if. Start with a 15-minute call, or write to{' '}
              <a href={`mailto:${STUDIO_EMAIL}`} className="underline">
                {STUDIO_EMAIL}
              </a>
              .
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center bg-[var(--color-accent-signal)] px-6 py-3 font-mono text-xs font-semibold text-white transition-colors hover:brightness-110"
            >
              Discuss your what if
            </Link>
          </section>

          <nav className="mt-14" aria-label="Other services">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
              Other services
            </h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {otherServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-block border border-[var(--color-border-hairline)] px-4 py-2 text-sm hover:bg-[var(--color-surface-subtle)]"
                  >
                    {s.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  );
}
