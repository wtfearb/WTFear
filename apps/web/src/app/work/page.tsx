import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { PageHead, Stack, at, two } from '@/components/live/Parts';
import { FinalCall } from '@/components/site/FinalCall';
import { WorkFilter } from '@/components/site/WorkFilter';
import { WORK_METHOD, WORK_PROJECTS } from '@/lib/content/work';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Work: client projects and our own products',
  description:
    'How WTFearB understands a problem and designs its solution, then the work: client projects first, then our own products, each with languages, tools and links.',
  path: '/work',
  ogSlug: 'work',
});

/** The list is sent to the browser, so our own notes stay behind. */
const LISTED = WORK_PROJECTS.map(({ placeholders: _, ...p }) => p);

export default function WorkPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead
          label={`(Work) \u2014 ${WORK_PROJECTS.length} projects`}
          lines={['Work that', 'moves *business*']}
        >
          <p>
            Every project starts with your problem, not our tools. Client work, our own products and
            the three we are designing now, each labelled for what it is.
          </p>
          <a className="lv-btn lv-btn-ink" href="#projects">
            See the full list <span aria-hidden="true">↓</span>
          </a>
        </PageHead>

        <section className="lv-dark lv-work lv-sheet" aria-labelledby="featured-title">
          <div className="lv-in">
            <div className="lv-head">
              <div>
                <p className="lv-label">Selected work</p>
                <Lines id="featured-title" size="md" lines={['Open one, *look inside*']} />
              </div>
              <p>
                Each one is labelled: live, demo or still in design. Demos and designs show sample
                data.
              </p>
            </div>
            <Stack />
          </div>
        </section>

        <section className="lv-sec lv-in" aria-labelledby="method-title">
          <div className="lv-head">
            <div>
              <p className="lv-label">Before we build</p>
              <Lines id="method-title" size="md" lines={['The problem', 'comes *first*']} />
            </div>
            <p>How we get from your what if to something running.</p>
          </div>
          <ol className="lv-four lv-five">
            {WORK_METHOD.map((m, i) => (
              <li key={m.title} data-rise="" style={at(i)}>
                <small>{two(i + 1)}</small>
                <h3 className="lv-xs">{m.title}</h3>
                <p>{m.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="lv-sec lv-in" id="projects" aria-labelledby="projects-title">
          <div className="lv-head">
            <div>
              <p className="lv-label">The full list</p>
              <Lines id="projects-title" size="md" lines={['Client work, then', 'our *own*']} />
            </div>
            <p>
              One client project so far, and {WORK_PROJECTS.length - 1} products of our own,
              labelled as ours with no client results attached. Three of them are still in design,
              and say so. The screens in the photos are samples.
            </p>
          </div>
          <WorkFilter projects={LISTED} />
        </section>

        <FinalCall source="work-final" />
      </main>
      <Footer />
    </>
  );
}
