import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { PageHead, at, two } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { shareImage } from '@/lib/og/og-registry';
import type { Metadata } from 'next';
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
    images: [{ url: shareImage('insights'), width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [shareImage('insights')],
  },
};

export default function InsightsIndexPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead label="(Insights) — Questions, answered" lines={['Ask first,', 'build *later*']}>
          <p>
            Plain answers for deciding how to build, then technical guides for the people who build
            it.
          </p>
          <nav className="lv-jump" aria-label="On this page">
            <a href="#choose">Choosing how to build</a>
            <a href="#guides">Technical guides</a>
          </nav>
          <DiscussButton source="insights-hero" size="lg" />
        </PageHead>

        <section id="choose" aria-labelledby="choose-title" className="lv-in lv-sec">
          <div className="lv-head">
            <Lines id="choose-title" size="md" lines={['Choosing', 'how to *build*']} />
            <p>Your options side by side, including when another option fits you better.</p>
          </div>
          <ol className="lv-index">
            {COMPARISON_LIST.map((c, i) => (
              <li key={c.slug} data-rise="">
                <Link href={`/compare/${c.slug}`}>
                  <small>{two(i + 1)}</small>
                  <h3>{c.title}</h3>
                  <p>{c.inShort}</p>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section id="guides" aria-labelledby="guides-title" className="lv-dark lv-sheet lv-guides">
          <div className="lv-in">
            <div className="lv-head">
              <Lines id="guides-title" size="md" lines={['Technical', '*guides*']} />
              <p>
                Written for developers and technical leads. Code and settings are examples to adapt
                to your own system.
              </p>
            </div>
            <ul>
              {PLAYBOOKS_LIST.map((pb, i) => (
                <li key={pb.slug} data-rise="" style={at(i % 3)}>
                  <Link href={`/insights/${pb.slug}`}>
                    <small className="lv-label">Guide {two(i + 1)}</small>
                    <h3>{pb.shortTitle}</h3>
                    <p>{pb.summary}</p>
                    <span className="lv-label">{pb.stack.slice(0, 3).join(' · ')}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FinalCall source="insights-final" />
      </main>
      <Footer />
    </>
  );
}
