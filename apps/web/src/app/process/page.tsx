import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { PageHead, Stages, at, two } from '@/components/live/Parts';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import { COMMITMENTS, ENGAGEMENT, HOME_FAQ, PROCESS } from '@/lib/content/home';
import { generateFaqJsonLd } from '@/lib/schema/json-ld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Our process: from questions to solutions',
  description:
    'How a project runs with WTFearB: a free 30-minute call, a fixed scope and price you agree first, working pieces every week, launch, and support after it.',
  path: '/process',
  ogSlug: 'process',
});

/** How a project runs, how to start one, and the questions people ask first. */
export default function ProcessPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead label="(Process)" lines={['From questions', 'to *solutions*']}>
          <p>{PROCESS.intro}</p>
          <ul className="lv-tags">
            {COMMITMENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </PageHead>

        <Stages label="The five steps" />

        <section className="lv-sec lv-in" aria-labelledby="gets-title">
          <div className="lv-head">
            <div>
              <p className="lv-label">What you hold</p>
              <Lines id="gets-title" size="md" lines={['Something in', 'hand, *every step*']} />
            </div>
            <p>You are never left guessing what is happening.</p>
          </div>
          <ul className="lv-rows">
            {PROCESS.stages.map((s, i) => (
              <li key={s.name} data-rise="">
                <small>{two(i + 1)}</small>
                <h3 className="lv-sm">{s.gets}</h3>
                <p>{s.getsDetail}</p>
                <span className="lv-tag">{s.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lv-hot lv-sheet" aria-labelledby="start-title">
          <div className="lv-in">
            <div className="lv-head">
              <div>
                <p className="lv-label">Ways to work together</p>
                <Lines id="start-title" size="md" lines={['Four ways', 'to *start*']} />
              </div>
              <p>{ENGAGEMENT.intro}</p>
            </div>
            <ul className="lv-four">
              {ENGAGEMENT.options.map((o, i) => (
                <li key={o.name} data-rise="" style={at(i)}>
                  <small>{two(i + 1)}</small>
                  <h3 className="lv-xs">{o.name}</h3>
                  <p>{o.bestFor}</p>
                </li>
              ))}
            </ul>
            <p className="lv-lede">{ENGAGEMENT.priceNote}</p>
          </div>
        </section>

        <Faq items={HOME_FAQ} />
        <script type="application/ld+json">{JSON.stringify(generateFaqJsonLd(HOME_FAQ))}</script>
        <FinalCall source="process-final" />
      </main>
      <Footer />
    </>
  );
}
