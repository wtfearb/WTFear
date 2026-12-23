import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { COMPARISON_LIST } from '@/lib/content/aeo-catalog';
import type { Metadata } from 'next';
import Link from 'next/link';
import type React from 'react';

const PAGE_TITLE = 'Comparisons: your options, side by side';
const PAGE_DESCRIPTION =
  'Plain comparisons to help you choose: WTFearB or an agency, a partner or your own hires, custom software or no-code tools, and more.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/compare',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/compare',
    siteName: 'WTFearB',
    type: 'website',
    images: [{ url: '/api/og?slug=compare', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/api/og?slug=compare'],
  },
};

export default function CompareIndexPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />

      <main id="main-content" className="flex-1">
        <header className="bg-[var(--color-mist)] pt-10 pb-10 md:pt-16 md:pb-14">
          <div className="wrap">
            <h1 className="display-xl m-0 max-w-[16ch]">Your options, side by side.</h1>
            <p className="lede m-0 mt-6 max-w-[52ch]">
              Every what if has more than one way to make it work. These pages lay out the
              trade-offs in plain words, including when another option is the better fit for you.
            </p>
            <div className="mt-8">
              <DiscussButton source="compare-hero" size="lg" />
            </div>
          </div>
        </header>

        <section aria-label="Comparisons" className="section">
          <div className="wrap">
            <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2">
              {COMPARISON_LIST.map((item) => (
                <li
                  key={item.slug}
                  className="flex flex-col gap-3 border-t border-[var(--color-rule-strong)] py-8"
                >
                  <h2 className="m-0 text-[1.5rem] font-bold leading-tight">
                    <Link href={`/compare/${item.slug}`} className="link-underline ring-brand">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="prose-body m-0">{item.summary}</p>
                  <p className="m-0 text-[1rem] text-[var(--color-body)]">
                    <strong className="text-[var(--color-ink)]">In short:</strong> {item.inShort}
                  </p>
                </li>
              ))}
            </ul>
            <p className="prose-body m-0 mt-10">
              Looking for technical detail?{' '}
              <Link href="/insights" className="link-underline ring-brand">
                Read our technical guides
              </Link>
              .
            </p>
          </div>
        </section>

        <FinalCall source="compare-final" />
      </main>

      <Footer />
    </div>
  );
}
