import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageHead } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { COMPARISON_LIST } from '@/lib/content/aeo-catalog';
import { sides } from '@/lib/content/sides';
import { shareImage } from '@/lib/og/og-registry';
import type { Metadata } from 'next';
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
    images: [{ url: shareImage('compare'), width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [shareImage('compare')],
  },
};

export default function CompareIndexPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead label="(Compare) — Before you choose" lines={['This one', '*or* that one']}>
          <p>
            Every what if has more than one way to make it work. These pages lay out the trade-offs
            in plain words, including when another option is the better fit for you.
          </p>
          <DiscussButton source="compare-hero" size="lg" />
        </PageHead>

        <section aria-label="Comparisons" className="lv-in">
          <ul className="lv-duels">
            {COMPARISON_LIST.map((c) => {
              const [a, b] = sides(c.title);
              return (
                <li key={c.slug} data-rise="">
                  <h2>
                    <Link href={`/compare/${c.slug}`}>
                      <span>{a}</span> <em>or</em> <span>{b}</span>
                    </Link>
                  </h2>
                  <p>
                    <b>In short:</b> {c.inShort}
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="lv-lede lv-after">
            Looking for technical detail? <Link href="/insights">Read our technical guides</Link>.
          </p>
        </section>

        <FinalCall source="compare-final" />
      </main>
      <Footer />
    </>
  );
}
