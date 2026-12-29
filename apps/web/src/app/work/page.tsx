import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines } from '@/components/live/Lines';
import { PageHead, Stack, at, two } from '@/components/live/Parts';
import { FinalCall } from '@/components/site/FinalCall';
import { WorkFilter } from '@/components/site/WorkFilter';
import { BUILT_COUNT, OPEN_SOURCE, WORK_METHOD, WORK_PROJECTS } from '@/lib/content/work';
import { pageMetadata } from '@/lib/seo/page-metadata';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Work: business and tech projects',
  description:
    'How WTFearB understands a problem, then the work: business projects for clients, tech projects of our own with AI agents, and open-source tools we set up.',
  path: '/work',
  ogSlug: 'work',
});

/** The list is sent to the browser, so our own notes stay behind. */
const LISTED = WORK_PROJECTS.map(({ placeholders: _, ...p }) => p);

const CLIENTS = WORK_PROJECTS.filter((p) => p.ownership === 'client').length;

export default function WorkPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead
          label={`(Work) \u2014 ${BUILT_COUNT} projects`}
          lines={['Work that', 'moves *business*']}
        >
          <p>
            Every project starts with your problem, not our tools. Business is what we built for
            clients. Tech is what we built ourselves, from AI agents to Instagram automation.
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
                Three systems our clients use today. The screens show sample data, so what belongs
                to a client stays with the client.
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
              <Lines id="projects-title" size="md" lines={['Business,', '*tech* and tools']} />
            </div>
            <p>
              {CLIENTS} business projects for clients, {BUILT_COUNT - CLIENTS} tech projects of our
              own, and {OPEN_SOURCE.length} open-source tools we set up and shape around your
              business. The screens in the photos are samples.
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
