import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import type { Metadata } from 'next';
import Link from 'next/link';

const PAGE_DESCRIPTION =
  'Principal engineering playbooks covering hybrid RAG retrieval, confidence escalation gates, legacy ERP modernization, and PostgreSQL RLS SaaS isolation.';

export const metadata: Metadata = {
  title: 'Insights: technical playbooks and guides',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/insights',
  },
  openGraph: {
    title: 'Insights: technical playbooks and guides',
    description: PAGE_DESCRIPTION,
    url: '/insights',
    siteName: 'WTFearB',
    type: 'website',
    images: [
      {
        url: '/api/og?slug=insights',
        width: 1200,
        height: 630,
        alt: 'WTFearB Engineering Playbooks & Tech Guides',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights: technical playbooks and guides',
    description: PAGE_DESCRIPTION,
    images: ['/api/og?slug=insights'],
  },
};

export default function PlaybooksIndexPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink-primary)] selection:bg-[var(--color-accent-signal)] selection:text-white flex flex-col">
      <Header />

      <main id="main-content" className="flex-1">
        {/* Editorial Header */}
        <section className="py-12 md:py-16 border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas-pure)]">
          <div className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-ink-muted)] mb-4">
              <Link
                href="/"
                className="hover:text-[var(--color-ink-primary)] underline decoration-[var(--color-border-hairline)]"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-[var(--color-accent-signal)] font-semibold">Playbooks</span>
            </div>

            <div className="max-w-3xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-signal)] font-semibold">
                Principal Engineering Guides &bull; Production Runbooks
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--color-ink-primary)] mt-3">
                Insights.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[var(--color-ink-secondary)] leading-relaxed">
                Step-by-step engineering tutorials, verified code snippets, and database schemas
                authored by our principal systems engineers for production deployment.
              </p>
            </div>
          </div>
        </section>

        {/* Playbooks List */}
        <section className="py-12 md:py-20">
          <div className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PLAYBOOKS_LIST.map((pb, idx) => (
                <article
                  key={pb.slug}
                  className="flex flex-col border border-[var(--color-border-hairline)] bg-[var(--color-canvas-pure)] p-6 sm:p-8 hover:border-[var(--color-ink-primary)] transition-all group"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border-hairline)]">
                    <span className="font-mono text-xs font-bold text-[var(--color-accent-signal)]">
                      PLAYBOOK [{String(idx + 1).padStart(2, '0')}]
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-ink-muted)]">
                      SPECIFICATION
                    </span>
                  </div>

                  <h2 className="text-xl font-bold tracking-tight text-[var(--color-ink-primary)] mt-4 group-hover:text-[var(--color-accent-signal)] transition-colors">
                    <Link href={`/insights/${pb.slug}`}>{pb.title}</Link>
                  </h2>

                  <p className="mt-3 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed flex-1">
                    {pb.summary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[var(--color-border-hairline)]">
                    <div className="font-mono text-xs text-[var(--color-ink-muted)] mb-3">
                      <span className="font-semibold text-[var(--color-ink-primary)]">
                        Target Latency:
                      </span>{' '}
                      {pb.targetLatency}
                    </div>

                    <ul
                      aria-label="Technology stack"
                      className="flex flex-wrap gap-1.5 mb-4 list-none m-0 p-0"
                    >
                      {pb.stack.map((t) => (
                        <li
                          key={t}
                          className="font-mono text-[11px] px-2 py-0.5 border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/insights/${pb.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-signal)] group-hover:underline"
                    >
                      <span>Read Playbook &amp; Code Specs</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Global Bottom CTA */}
        <section className="py-16 border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas-pure)]">
          <div className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink-primary)]">
              Need Us to Implement These Patterns in Your Repository?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-ink-secondary)] max-w-xl mx-auto">
              Our 2-week rapid engineering sprint delivers production AI agent runtimes directly to
              your GitHub organization with 100% test coverage.
            </p>
            <div className="mt-6">
              <Link
                href="/contact?intent=audit"
                className="inline-flex items-center justify-center px-6 py-3 bg-[var(--color-accent-signal)] text-white font-mono text-xs uppercase tracking-wider font-semibold hover:brightness-110 transition-all"
              >
                <span>Discuss Architecture &amp; Scope</span>
                <span className="ml-2">&rarr;</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
