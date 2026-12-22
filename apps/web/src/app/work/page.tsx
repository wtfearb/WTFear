import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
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

export default function WorkPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1">
        <section aria-labelledby="work-title" className="pt-14 md:pt-24">
          <div className="wrap">
            <h1 id="work-title" className="display-xl m-0 max-w-[14ch]">
              How we work, before what we built.
            </h1>
            <p className="lede m-0 mt-6 max-w-[44ch] text-[var(--color-body)]">
              We help businesses grow with digital services and workflow automation that keeps them
              running smoothly. Every project starts with a problem someone is stuck on. This is the
              path we take from that problem to a system that keeps working.
            </p>
            <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-4 md:gap-6">
              {WORK_METHOD.map((m, i) => (
                <li
                  key={m.title}
                  className="flex flex-col gap-3 border-t-2 border-[var(--color-ink)] pt-5"
                >
                  <span
                    aria-hidden="true"
                    className="text-[2.75rem] font-extrabold leading-none text-[var(--color-vermilion)]"
                    style={{ fontVariationSettings: "'wdth' 125" }}
                  >
                    {i + 1}
                  </span>
                  <h2 className="m-0 text-[1.3125rem] font-bold">{m.title}</h2>
                  <p className="prose-body m-0">{m.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="projects-title" className="section">
          <div className="wrap">
            <h2 id="projects-title" className="display-lg m-0">
              Work That Speaks Through Execution.
            </h2>
            <p className="prose-body m-0 mt-4 max-w-[56ch]">
              Client work comes first. Our own products follow: things we built and run ourselves,
              labelled as ours, with no client results attached.
            </p>
            <WorkFilter projects={WORK_PROJECTS} />
          </div>
        </section>

        <FinalCall source="work-final" />
      </main>
      <Footer />
    </div>
  );
}
