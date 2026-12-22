import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import { Illus } from '@/components/site/Illus';
import { ProcessStages } from '@/components/site/ProcessStages';
import { BRAND_NAME_FAQ } from '@/lib/brand';
import {
  CAPABILITIES,
  ENGAGEMENT,
  FOUNDER,
  HERO,
  HERO_QUESTIONS,
  HOME_FAQ,
  PROBLEMS,
  PROCESS,
  PROOF,
  TURN,
} from '@/lib/content/home';
import { STORY_PROJECTS } from '@/lib/content/work';
import { generateFaqJsonLd } from '@/lib/schema/json-ld';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';

const FLOW = ['Order', 'Counter', 'Kitchen', 'Rider', 'Owner'] as const;

/**
 * Home: the scroll story (design/PLAN-old-look-new-flow.md, approved 2026-12-22).
 * question → turn → problems → proof → capabilities → process → engagement → FAQ → invitation.
 */
export default function HomePage(): React.ReactElement {
  const faqJsonLd = generateFaqJsonLd(HOME_FAQ);
  const [bv, insta] = STORY_PROJECTS;
  const bvShot = bv.images[0];

  return (
    <>
      <Header />
      <main id="main-content">
        {/* 1. The question */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div>
              <span className="badge">Hyderabad tech agency</span>
              <h1 id="hero-title" style={{ marginTop: 20 }}>
                Make <span className="accent">&lsquo;What If&rsquo;</span> Work.
              </h1>
              <p className="lede">
                {HERO.agenda} {HERO.lede}
              </p>
              <div className="actions">
                <DiscussButton source="home-hero" size="lg" />
                <Link href={HERO.secondaryHref} className="btn btn-lg">
                  {HERO.secondaryLabel}
                </Link>
              </div>
              <p className="reply">{HERO.reply}</p>
            </div>
            <div className="qpanel">
              <p className="qpanel-top">
                <span>Questions we hear</span>
                <span>Is one of them yours?</span>
              </p>
              <ul className="qgrid">
                {HERO_QUESTIONS.map((q) => (
                  <li key={q.question} className={`qcard${q.highlight ? ' on' : ''}`}>
                    <small>{q.who}</small>
                    {q.question}
                    <span className="q">?</span>
                  </li>
                ))}
              </ul>
              <p className="qpanel-foot">From possibility to working systems</p>
            </div>
          </div>
        </section>

        {/* 2. The turn */}
        <section className="band white" aria-labelledby="turn-title">
          <div className="wrap turn">
            <div>
              <span className="badge">Why we exist</span>
              <h2 id="turn-title" className="h2" style={{ marginTop: 20 }}>
                {TURN.heading}
              </h2>
              <p className="turn-meaning">{TURN.meaning}</p>
            </div>
            <div>
              {TURN.paragraphs.map((p) => (
                <p key={p} className="prose">
                  {p}
                </p>
              ))}
              <p className="promise">{TURN.promise}</p>
              <div className="signed">
                {FOUNDER.photo ? (
                  <img className="face" src={FOUNDER.photo} alt="" width={64} height={64} />
                ) : (
                  <div className="slot face" aria-hidden="true">
                    photo
                  </div>
                )}
                <p>
                  {FOUNDER.name ?? '[to confirm: founder\u2019s name]'}, {FOUNDER.role}
                  <br />
                  <span>{FOUNDER.line ?? '[to confirm: one line on why you started it]'}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. The problems */}
        <section className="band" aria-labelledby="problems-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">Where it hurts</span>
                <h2 id="problems-title" className="h2">
                  {PROBLEMS.heading}
                </h2>
              </div>
              <p className="side-note">{PROBLEMS.intro}</p>
            </div>
            <ul className="cards c3">
              {PROBLEMS.tiles.map((t) => (
                <li key={t.title} className="card">
                  <p className="card-top">
                    <b>{t.title}</b>
                    <span>{t.kind}</span>
                  </p>
                  <Illus name={t.illus} />
                  <h3 className="pain">{t.frustration}</h3>
                  <p className="fix">{t.solution}</p>
                  <p className="foot">
                    <Link href={t.href} className="mono-link">
                      How we fix it<span className="visually-hidden">: {t.title}</span>
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. The proof: client work first, then our own products */}
        <section className="band white" aria-labelledby="work-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">Proof</span>
                <h2 id="work-title" className="h2">
                  {PROOF.heading}
                </h2>
              </div>
              <p className="side-note">{PROOF.intro}</p>
            </div>
            <p className="thread">
              <span className="q" aria-hidden="true">
                ?
              </span>
              {PROOF.thread}
            </p>
            <article className="featured">
              <div className="featured-body">
                <span className="own">Client work</span>
                <h3>{bv.name}, Nalgonda</h3>
                <p className="whatif">
                  <b>Their what if</b>
                  {bv.whatIf}
                </p>
                <dl className="kv">
                  <dt>We built</dt>
                  <dd>{bv.solution}</dd>
                  <dt>Result</dt>
                  <dd>{bv.outcome}</dd>
                  <dt>Built with</dt>
                  <dd>{[...bv.languages, ...bv.tools.slice(0, 5)].join(', ')}</dd>
                </dl>
                <div className="actions">
                  <Link href={`/work/${bv.slug}`} className="btn btn-primary">
                    Read the case study
                  </Link>
                  {bv.links.live ? (
                    <a
                      href={bv.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-link"
                    >
                      Live site<span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="featured-shot">
                <p className="top">
                  <span>One order, phone to doorstep</span>
                  <span>Live</span>
                </p>
                <ol className="flowline" aria-label="The five parts of the system">
                  {FLOW.map((f) => (
                    <li key={f}>
                      <span className={f === 'Kitchen' ? 'on' : undefined}>{f}</span>
                    </li>
                  ))}
                </ol>
                {bvShot ? (
                  <figure className="shot">
                    <Image
                      src={bvShot.src}
                      alt={bvShot.alt}
                      width={bvShot.width}
                      height={bvShot.height}
                      sizes="(max-width: 900px) 100vw, 560px"
                    />
                    <figcaption>{bvShot.caption}</figcaption>
                  </figure>
                ) : null}
              </div>
            </article>

            <div className="work-rows">
              <p className="rows-head">
                <span>More work</span>
                <Link href="/work" className="mono-link">
                  See all work
                </Link>
              </p>
              <article className="work-row">
                <span className="own product">Our product</span>
                <div>
                  <h3>{insta.name}</h3>
                  <p className="tools">{insta.tools.slice(0, 5).join(', ')}</p>
                </div>
                <p>
                  Someone comments a keyword under your reel and gets the link in their DMs within
                  seconds. Set up for each business; live for a client since December 2026.
                </p>
                <Link href={`/work/${insta.slug}`} className="mono-link">
                  About {insta.name}
                </Link>
              </article>
              <article className="work-row">
                <span className="own product">Built in-house</span>
                <div>
                  <h3>Reference builds</h3>
                  <p className="tools">AI assistants, document tools, ERP and SaaS demos</p>
                </div>
                <p>
                  Products we built to try ideas end to end before offering them to clients.
                  Labelled as ours, not client work.
                </p>
                <Link href="/work#projects" className="mono-link">
                  See the in-house builds
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* 5. What we can build */}
        <section className="band" aria-labelledby="cap-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">What we can build</span>
                <h2 id="cap-title" className="h2">
                  {CAPABILITIES.heading}
                  <br />
                  <span className="accent">{CAPABILITIES.headingAccent}</span>
                </h2>
              </div>
              <p className="side-note">{CAPABILITIES.subline}</p>
            </div>
            <div className="cap-grid">
              <aside className="scope" aria-label="What every project gets">
                <p className="scope-title">Every project, any size</p>
                <Illus name="layers" variant="dark" className="illus-dark" />
                <ul>
                  {CAPABILITIES.scope.map((s) => (
                    <li key={s.title}>
                      <Illus name={s.illus} variant="icon" className="scope-icon" />
                      <div>
                        <b>{s.title}</b>
                        <span>{s.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="scope-foot">One team plans it, builds it and supports it.</p>
              </aside>
              <ul className="cards c2">
                {CAPABILITIES.items.map((c) => (
                  <li key={c.label} className="card cap">
                    <div className="cap-head">
                      <div>
                        <span className="label">{c.label}</span>
                        <h3 className="h3">{c.title}</h3>
                      </div>
                      <Illus name={c.illus} className="cap-thumb" />
                    </div>
                    <p>{c.what}</p>
                    <dl>
                      <dt>For</dt>
                      <dd>{c.forWho}</dd>
                      <dt>For example</dt>
                      <dd>{c.example}</dd>
                    </dl>
                    <p className="tags">
                      {c.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </p>
                    <div className="foot-row">
                      <DiscussButton
                        source={`home-capability-${c.domain}`}
                        domains={[c.domain]}
                        variant="link"
                        label="Ask about this"
                      />
                      <Link href={c.href} className="mono-link quiet">
                        Service details<span className="visually-hidden">: {c.label}</span>
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. How a project runs */}
        <section
          className="band white"
          id="how-we-work"
          aria-labelledby="process-title"
          style={{ scrollMarginTop: 72 }}
        >
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">How a project runs</span>
                <h2 id="process-title" className="h2">
                  {PROCESS.heading}
                </h2>
              </div>
              <p className="side-note">{PROCESS.intro}</p>
            </div>
            <ProcessStages />
          </div>
        </section>

        {/* 7. Ways to work together */}
        <section className="band" aria-labelledby="engage-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">Ways to work together</span>
                <h2 id="engage-title" className="h2">
                  {ENGAGEMENT.heading}
                </h2>
              </div>
              <p className="side-note">{ENGAGEMENT.intro}</p>
            </div>
            <div className="engage">
              <ul className="options">
                {ENGAGEMENT.options.map((o, i) => (
                  <li key={o.name} className={`opt${i === 3 ? ' mark' : ''}`}>
                    <h3>
                      {o.kicker}
                      <small>{o.name}</small>
                    </h3>
                    <p>{o.bestFor}</p>
                  </li>
                ))}
              </ul>
              <aside className="summary" aria-labelledby="pricing-title">
                <p className="summary-title" id="pricing-title">
                  How pricing works
                </p>
                <dl>
                  {ENGAGEMENT.summary.map(([k, v]) => (
                    <div key={k} style={{ display: 'contents' }}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="note">{ENGAGEMENT.priceNote}</p>
                <DiscussButton source="home-engagement" />
              </aside>
            </div>
          </div>
        </section>

        <Faq items={[...HOME_FAQ, BRAND_NAME_FAQ]} />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

        <FinalCall source="home-final" />
      </main>
      <Footer />
    </>
  );
}
