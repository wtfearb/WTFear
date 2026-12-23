import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import type { Metadata } from 'next';
import Link from 'next/link';
import type React from 'react';

const PAGE_TITLE = 'Insights: comparisons and technical guides';
const PAGE_DESCRIPTION =
  'Plain comparisons to help you choose how to build, and technical guides on AI search, AI agents, ERP replacement and multi-customer SaaS.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/insights',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/insights',
    siteName: 'WTFearB',
    type: 'website',
    images: [{ url: '/api/og?slug=insights', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/api/og?slug=insights'],
  },
};

export default function InsightsIndexPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />

      <main id="main-content" className="flex-1">
        <header className="bg-[var(--color-mist)] pt-10 pb-10 md:pt-16 md:pb-14">
          <div className="wrap">
            <h1 className="display-xl m-0 max-w-[14ch]">Insights.</h1>
            <p className="lede m-0 mt-6 max-w-[52ch]">
              Plain answers for deciding how to build, then technical guides for the people who
              build it.
            </p>
            <div className="mt-8">
              <DiscussButton source="insights-hero" size="lg" />
            </div>
          </div>
        </header>

        <section aria-labelledby="choose-title" className="section">
          <div className="wrap">
            <h2 id="choose-title" className="display-lg m-0">
              Choosing how to build
            </h2>
            <p className="prose-body m-0 mt-4 max-w-[56ch]">
              Your options side by side, including when another option fits you better.
            </p>
            <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2">
              {COMPARISON_LIST.map((c) => (
                <li
                  key={c.slug}
                  className="flex flex-col gap-3 border-t border-[var(--color-rule-strong)] py-6"
                >
                  <h3 className="m-0 text-[1.375rem] font-bold leading-tight">
                    <Link href={`/compare/${c.slug}`} className="link-underline ring-brand">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="prose-body m-0">{c.inShort}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="guides-title" className="section bg-[var(--color-mist)]">
          <div className="wrap">
            <h2 id="guides-title" className="display-lg m-0">
              Technical guides
            </h2>
            <p className="prose-body m-0 mt-4 max-w-[56ch]">
              Written for developers and technical leads. Code and settings are examples to adapt to
              your own system.
            </p>
            <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2">
              {PLAYBOOKS_LIST.map((pb) => (
                <li
                  key={pb.slug}
                  className="flex flex-col gap-3 border-t border-[var(--color-rule-strong)] py-6"
                >
                  <h3 className="m-0 text-[1.375rem] font-bold leading-tight">
                    <Link href={`/insights/${pb.slug}`} className="link-underline ring-brand">
                      {pb.shortTitle}
                    </Link>
                  </h3>
                  <p className="prose-body m-0">{pb.summary}</p>
                  <p className="m-0 text-[0.9375rem] text-[var(--color-body)]">
                    {pb.stack.join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FinalCall source="insights-final" />
      </main>

      <Footer />
    </div>
  );
}
