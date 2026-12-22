import type React from 'react';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** FAQ list on native <details>: no script, keyboard friendly. */
export function Faq({
  items,
  heading = 'Questions',
}: { items: readonly FaqItem[]; heading?: string }): React.ReactElement {
  return (
    <section aria-labelledby="faq-heading" className="section">
      <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 id="faq-heading" className="display-lg m-0">
          {heading}
        </h2>
        <div className="faq border-t border-[var(--color-rule-strong)]">
          {items.map((item) => (
            <details key={item.question} className="border-b border-[var(--color-rule-strong)]">
              <summary className="ring-brand flex items-start justify-between gap-4 py-5 text-[1.1875rem] font-semibold leading-snug">
                <h3 className="m-0 text-[inherit] font-[inherit]">{item.question}</h3>
                <span
                  aria-hidden="true"
                  className="faq-plus text-[1.75rem] leading-none text-[var(--color-ink)]"
                >
                  +
                </span>
              </summary>
              <p className="prose-body m-0 pb-6 pr-10">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
