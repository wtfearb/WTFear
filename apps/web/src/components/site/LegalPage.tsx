import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import type React from 'react';

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

/**
 * Plain-language legal page. These are drafts for falcon to review with a
 * lawyer before launch (REQUIREMENTS 6.9); they are not legal advice.
 */
export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: readonly LegalSection[];
}): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1 pb-24 pt-14 md:pt-20">
        <article className="wrap max-w-[860px]">
          <h1 className="display-lg m-0">{title}</h1>
          <p className="m-0 mt-4 text-[0.9375rem] text-[var(--color-body)]">
            Last updated: {updated}
          </p>
          <p className="lede m-0 mt-8">{intro}</p>
          {sections.map((s) => (
            <section
              key={s.heading}
              className="mt-12 border-t border-[var(--color-rule-strong)] pt-6"
            >
              <h2 className="m-0 text-[1.5rem] font-bold">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="prose-body m-0 mt-4 text-[var(--color-ink)]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
