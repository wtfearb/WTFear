import Link from '@/components/site/Link';
import { MANIFESTO, SHOWCASE, STAGES } from '@/lib/content/live';
import type React from 'react';
import { Lines, cased } from './Lines';
import { Loop, lookStyle } from './Loop';

export const at = (i: number) => ({ '--i': i }) as React.CSSProperties;
export const two = (n: number) => String(n).padStart(2, '0');

/** Splits the manifesto into words and keeps its *marked* phrases together. */
function litWords(): React.ReactNode[] {
  return MANIFESTO.split(/(\*[^*]+\*)/).flatMap((part, i) =>
    part.startsWith('*')
      ? [
          <span key={`m${i}`} className="lv-mark">
            {part.slice(1, -1)}
          </span>,
          ' ',
        ]
      : part
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .flatMap((w, k) => [<span key={`${i}-${k}`}>{w}</span>, ' '])
  );
}

/** The statement that lights up word by word as it is scrolled. */
export function Manifesto(): React.ReactElement {
  return (
    <p className="lv-manifesto" data-lit="">
      {litWords()}
    </p>
  );
}

/** The four pinned project cards, each sliding over the last. */
export function Stack(): React.ReactElement {
  return (
    <div className="lv-stack" data-stack="">
      {SHOWCASE.map((c, i) => (
        <div key={c.name} style={at(i)}>
          <article data-card="" style={lookStyle(c.look)}>
            <header className="lv-label">
              <span>{`(${two(i + 1)}/${two(SHOWCASE.length)}) \u2014 ${c.kind}`}</span>
              <span>
                <i /> 2026
              </span>
            </header>
            <div className="lv-case">
              <div className="lv-case-pic">
                <div className="lv-browser">
                  <p>
                    <i />
                    <i />
                    <i />
                    <span>{c.address}</span>
                  </p>
                  <div>
                    <Loop id={c.look} />
                  </div>
                </div>
              </div>
              <div className="lv-case-say">
                <div>
                  <span className="lv-tag lv-tag-hot">★ {c.tag}</span>
                  <h3 className="lv-md">{cased(c.name)}</h3>
                  <p>{c.text}</p>
                </div>
                <ol>
                  {c.points.map((p, k) => (
                    <li key={p}>
                      <small>{two(k + 1)}</small>
                      {p}
                    </li>
                  ))}
                </ol>
                <footer>
                  <ul className="lv-tags">
                    {c.tools.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {c.external ? (
                    <a
                      className="lv-btn lv-btn-ink"
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {c.cta} <span aria-hidden="true">↗</span>
                      <span className="visually-hidden">: {c.name} (new tab)</span>
                    </a>
                  ) : (
                    <Link className="lv-btn lv-btn-ink" href={c.href}>
                      {c.cta} <span aria-hidden="true">→</span>
                      <span className="visually-hidden">: {c.name}</span>
                    </Link>
                  )}
                </footer>
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

/** The five steps, moving sideways while the section is pinned. */
export function Stages({ label }: { label: string }): React.ReactElement {
  return (
    <section className="lv-dark lv-side" data-side="" aria-labelledby="stages-title">
      <div className="lv-pin">
        <div className="lv-in lv-head">
          <div>
            <p className="lv-label">{label}</p>
            <Lines id="stages-title" size="md" lines={['Question *to*', 'solution']} />
          </div>
          <p>
            Five steps, with a live link every week, so you always know exactly where your project
            is.
          </p>
        </div>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrolls sideways on phones */}
        <ol data-track="" tabIndex={0} aria-label="The five steps">
          {STAGES.map((s, i) => (
            <li key={s.name} data-last={i === STAGES.length - 1 || undefined}>
              <p className="lv-label">
                <span>Step</span>
                <span>{s.when}</span>
              </p>
              <b aria-hidden="true">{two(i + 1)}</b>
              <h3 className="lv-sm">{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="lv-in" aria-hidden="true">
          <div className="lv-meter">
            <i data-meter="" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Where a page sits: the section it belongs to, then its own name. */
export function Crumb({
  to,
  href,
  here,
}: {
  to: string;
  href: string;
  here: string;
}): React.ReactElement {
  return (
    <nav aria-label="Breadcrumb" className="lv-crumb lv-label">
      <Link href={href}>{to}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{cased(here)}</span>
    </nav>
  );
}

/** The opening of an inner page. `long` is for titles that are sentences. */
export function PageHead({
  label,
  crumb,
  lines,
  long,
  children,
}: {
  label?: string;
  crumb?: { readonly to: string; readonly href: string; readonly here: string };
  lines: readonly string[];
  long?: boolean;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <header className={`lv-top lv-in${long ? ' lv-top-long' : ''}`}>
      {crumb ? <Crumb {...crumb} /> : <p className="lv-label">{label ? cased(label) : null}</p>}
      <Lines as="h1" lines={lines} />
      <div className="lv-top-say">{children}</div>
    </header>
  );
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** A reading page: the list of parts stays beside the text. */
export function Reader({
  parts,
  children,
}: {
  parts: readonly string[];
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="lv-read lv-in">
      <nav aria-label="On this page">
        <p className="lv-label">On this page</p>
        <ol>
          {parts.map((p) => (
            <li key={p}>
              <a href={`#${slugify(p)}`}>{p}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div>{children}</div>
    </div>
  );
}

/** Links to the pages next to this one. */
export function Next({
  label,
  links,
}: {
  label: string;
  links: readonly { readonly name: string; readonly href: string }[];
}): React.ReactElement {
  return (
    <nav aria-label={label} className="lv-next lv-in lv-sec">
      <h2 className="lv-label">{label}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>
              {l.name} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The next step, on an ember sheet. */
export function Ask({
  lines,
  children,
}: {
  lines: readonly string[];
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <section className="lv-hot lv-sheet lv-nudge" aria-labelledby="next-step">
      <div className="lv-in">
        <Lines id="next-step" size="md" lines={lines} />
        <div>{children}</div>
      </div>
    </section>
  );
}
