import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { FinalCall } from '@/components/site/FinalCall';
import { Illus } from '@/components/site/Illus';
import { WorkFilter } from '@/components/site/WorkFilter';
import { WORK_METHOD, WORK_PROJECTS } from '@/lib/content/work';
import type { IllusKey } from '@/lib/illus';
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

const METHOD_ILLUS: readonly IllusKey[] = ['discover', 'plan', 'build', 'maintain'];

export default function WorkPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-head" aria-labelledby="work-title">
          <div className="wrap">
            <span className="badge">Our work</span>
            <h1 id="work-title">How we work, before what we built.</h1>
            <p className="lede">
              Every project starts with your problem, not our tools. Here&rsquo;s how we get from
              your what if to something running, then the work itself: client projects first, then
              products we built ourselves.
            </p>
          </div>
        </section>

        <section className="band white" aria-labelledby="method-title">
          <div className="wrap">
            <h2 id="method-title" className="visually-hidden">
              How we understand a problem and design its solution
            </h2>
            <ol className="understand">
              {WORK_METHOD.map((m, i) => (
                <li key={m.title} className="u-step">
                  <Illus name={METHOD_ILLUS[i] ?? 'plan'} />
                  <h3>
                    <b>{String(i + 1).padStart(2, '0')}</b>
                    {m.title}
                  </h3>
                  <p>{m.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="band"
          id="projects"
          aria-labelledby="projects-title"
          style={{ scrollMarginTop: 72 }}
        >
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">Projects</span>
                <h2 id="projects-title" className="h2">
                  Work That Speaks Through Execution.
                </h2>
              </div>
              <p className="side-note">
                Client work comes first. Our own products follow: things we built and run ourselves,
                labelled as ours, with no client results attached.
              </p>
            </div>
            <WorkFilter projects={WORK_PROJECTS} />
          </div>
        </section>

        <FinalCall source="work-final" />
      </main>
      <Footer />
    </>
  );
}
