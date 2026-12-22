import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { COMPARISON_LIST } from '@/lib/content/aeo-catalog';
import type { Metadata } from 'next';
import Link from 'next/link';

const PAGE_DESCRIPTION =
  'Architectural and cost comparisons: WTFearB embedded senior pods vs traditional agencies, full-time hiring, custom agents, and voice pipelines.';

export const metadata: Metadata = {
  title: 'Engineering Comparisons & Tradeoffs',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/compare',
  },
  openGraph: {
    title: 'Engineering Comparisons & Tradeoffs',
    description: PAGE_DESCRIPTION,
    url: '/compare',
    siteName: 'WTFearB',
    type: 'website',
    images: [
      {
        url: '/api/og?slug=compare',
        width: 1200,
        height: 630,
        alt: 'WTFearB Engineering Comparisons & Tradeoffs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Comparisons & Tradeoffs',
    description: PAGE_DESCRIPTION,
    images: ['/api/og?slug=compare'],
  },
};

export default function CompareIndexPage(): React.ReactElement {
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
              <span className="text-[var(--color-accent-signal)] font-semibold">Compare</span>
            </div>

            <div className="max-w-3xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-signal)] font-semibold">
                Architectural Tradeoff Analysis &bull; Objective Criteria
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--color-ink-primary)] mt-3">
                Engineering Model Comparisons.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[var(--color-ink-secondary)] leading-relaxed">
                Choosing the right engineering execution vehicle determines whether your system
                ships to production this month or stalls in development purgatory.
              </p>
            </div>
          </div>
        </section>

        {/* Index Cards */}
        <section className="py-12 md:py-20">
          <div className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {COMPARISON_LIST.map((item, idx) => (
                <article
                  key={item.slug}
                  className="flex flex-col border border-[var(--color-border-hairline)] bg-[var(--color-canvas-pure)] p-6 sm:p-8 hover:border-[var(--color-ink-primary)] transition-all group"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border-hairline)]">
                    <span className="font-mono text-xs font-bold text-[var(--color-accent-signal)]">
                      COMPARISON [{String(idx + 1).padStart(2, '0')}]
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-ink-muted)]">
                      TRADE-OFF
                    </span>
                  </div>

                  <h2 className="text-xl font-bold tracking-tight text-[var(--color-ink-primary)] mt-4 group-hover:text-[var(--color-accent-signal)] transition-colors">
                    <Link href={`/compare/${item.slug}`}>{item.title}</Link>
                  </h2>

                  <p className="mt-3 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed flex-1">
                    {item.summary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[var(--color-border-hairline)]">
                    <div className="font-mono text-xs text-emerald-800 bg-emerald-50/50 p-2.5 border border-emerald-200/60 mb-4">
                      <span className="font-bold">Key Delta:</span> {item.keyMetric}
                    </div>

                    <Link
                      href={`/compare/${item.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-signal)] group-hover:underline"
                    >
                      <span>Read Full Architectural Matrix</span>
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
              Evaluate Your Specific Architecture with Our Team.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-ink-secondary)] max-w-xl mx-auto">
              Book a 30-Minute Architecture Audit. We will analyze your engineering roadmap and give
              you an honest technical assessment.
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
