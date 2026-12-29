import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Deck } from '@/components/live/Deck';
import { Explorer, StackGrid } from '@/components/live/Explorer';
import { HeroSites, HeroWord } from '@/components/live/HeroMoves';
import { Insight } from '@/components/live/Insight';
import { Lines } from '@/components/live/Lines';
import { Manifesto, Stack, Stages } from '@/components/live/Parts';
import { Report } from '@/components/live/Report';
import { Terminal } from '@/components/live/Terminal';
import { DiscussLink } from '@/components/site/DiscussLink';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { HERO, HOME_FAQ } from '@/lib/content/home';
import {
  AI_CARDS,
  ALSO_BUILT,
  BAND_BUSINESS,
  BAND_TECH,
  COUNTS,
  DIRECT,
  GLANCE,
  HERO_BADGES,
  HERO_LABEL,
  LIBRARY,
  SHOWCASE,
  WHAT_IFS,
  WHO_FOR,
  visibleKindWords,
} from '@/lib/content/live';
import { LOOKS } from '@/lib/content/looks';
import { altOf, toneOf } from '@/lib/content/photos';
import { BUILT_COUNT, WORK_PROJECTS } from '@/lib/content/work';
import { generateFaqJsonLd } from '@/lib/schema/json-ld';
import { BOOKING_URL } from '@/lib/site-config';
import Image, { getImageProps } from 'next/image';
import type React from 'react';

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;
const two = (n: number) => String(n).padStart(2, '0');

function letters(word: string, from: number): React.ReactElement {
  return (
    <span className="lv-letters">
      {[...word].map((c, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: letters of a fixed word
        <span key={i} style={at(from + i)}>
          {c === ' ' ? '\u00a0' : c}
        </span>
      ))}
    </span>
  );
}

function Band({ words }: { words: readonly string[] }): React.ReactElement {
  return (
    <div className="lv-band">
      <div data-band="">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy ? true : undefined}>
            {words.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Home, live (falcon, 2026-12-28). Section order and pace follow the reference falcon chose. */
export default function HomePage(): React.ReactElement {
  const kind = visibleKindWords();
  // The front card of the phone hero is the biggest thing on that screen, so phones fetch it first.
  const front = SHOWCASE.find((c) => c.stage === 'running');
  const card = front
    ? getImageProps({ src: LOOKS[front.look].photo, alt: '', fill: true, sizes: '360px' }).props
    : undefined;
  return (
    <>
      {card ? (
        <link
          rel="preload"
          as="image"
          href={card.src}
          imageSrcSet={card.srcSet}
          imageSizes={card.sizes}
          media="(max-width: 900px)"
          fetchPriority="high"
        />
      ) : null}
      <Header />
      <main id="main-content" className="home">
        <section className="lv-hero" aria-labelledby="hero-title">
          <div className="lv-in">
            <div className="lv-hero-head">
              <p>
                <span>(01) — </span>
                {HERO_LABEL}
              </p>
              <p>
                <i className="lv-live" /> Free first call
              </p>
            </div>
            <div className="lv-title">
              <HeroSites />
              <h1 id="hero-title" className="lv-display">
                <span className="lv-row" data-drift="-15">
                  {letters('Make', 0)} <em className="lv-serif">{letters('‘what if’', 4)}</em>
                  <small aria-hidden="true">(Every business has one. We build it.)</small>
                </span>{' '}
                <span className="lv-row lv-row-2" data-drift="12">
                  <strong>{letters('work', 6)}</strong>{' '}
                  <span className="lv-for">
                    {letters('for', 10)} <HeroWord />
                  </span>
                </span>
              </h1>
            </div>
            <Deck />
            <div className="lv-pitch">
              <p>{HERO.offer}</p>
              <div>
                <a
                  className="lv-btn lv-btn-ink"
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a 30{'\u2011'}min chat <span aria-hidden="true">↗</span>
                </a>
                <Link className="lv-btn lv-btn-line" href="/work">
                  See our work
                </Link>
              </div>
              <Link
                className="lv-badges"
                href="/work"
                aria-label={`${BUILT_COUNT} systems built. See our work`}
              >
                {HERO_BADGES.map((b) => (
                  <Image key={b} src={b} alt="" width={96} height={96} />
                ))}
                <b>{BUILT_COUNT}</b>
                <span>systems built</span>
              </Link>
            </div>
          </div>
          <div className="lv-rail lv-in">
            <p className="lv-label">(What people come to us with)</p>
            <div className="lv-loop">
              <div>
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy ? true : undefined}>
                    {WHAT_IFS.map((w) => (
                      <li key={w.ask}>
                        <i aria-hidden="true">?</i>
                        <span>
                          <b>{w.ask}</b>
                          <small>{w.area}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="lv-bands">
          <Band words={BAND_BUSINESS} />
          <Band words={BAND_TECH} />
        </div>

        <section className="lv-sec lv-in" id="understand" aria-labelledby="insight-title">
          <div className="lv-head">
            <div>
              <p className="lv-label">(02) — Business understanding</p>
              <Lines id="insight-title" size="lg" lines={['First we learn', 'your *business*']} />
            </div>
            <p>
              Software is the last step. We watch how the work really happens, read what the numbers
              say, and only then build. Pick what hurts and see how we would go about it.
            </p>
          </div>
          <Insight />
        </section>

        <section className="lv-dark lv-work" id="work" aria-labelledby="work-title">
          <div className="lv-in">
            <div className="lv-head">
              <div>
                <p className="lv-label">(03) — Selected work</p>
                <Lines id="work-title" lines={['Built around', 'the *business*']} />
              </div>
              <p>
                A CRM that forgets no lead. A sales channel with no middleman. A page that answers
                itself. Each one is labelled: live, demo or still in design.
              </p>
            </div>
            <Stack />
            <div className="lv-also">
              <header>
                <p className="lv-sm">
                  Also <em>built</em> in-house
                </p>
                <Link className="lv-label" href="/work">
                  (All {WORK_PROJECTS.length} projects)
                </Link>
              </header>
              {ALSO_BUILT.map(([name, what, img], i) => (
                <Link key={name} href="/work#projects" data-rise="">
                  <small>{two(i + SHOWCASE.length + 1)}</small>
                  <span>
                    <b className="lv-md">{name}</b>
                    <small>{what}</small>
                  </span>
                  <Image src={img} alt="" width={240} height={150} sizes="240px" />
                  <i aria-hidden="true">↗</i>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="lv-sec lv-in" aria-label="Why we exist">
          <p className="lv-label">(04) — What the fear brains</p>
          <Manifesto />
        </section>

        <section className="lv-sec lv-in lv-glance" id="about" aria-labelledby="glance-title">
          <div>
            <p className="lv-label">(05) — At a glance</p>
            <h2 id="glance-title" className="lv-md">
              What is <em>WTFearB?</em>
            </h2>
            <p className="lv-lede">{GLANCE.about}</p>
            <dl>
              {GLANCE.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="lv-xs">What does WTFearB build?</h3>
            <div className="lv-table">
              <table>
                <caption className="lv-label">Services at a glance</caption>
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">What you get</th>
                    <th scope="col">Built with</th>
                  </tr>
                </thead>
                <tbody>
                  {GLANCE.services.map(([a, b, c]) => (
                    <tr key={a}>
                      <th scope="row">{a}</th>
                      <td>{b}</td>
                      <td>{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="lv-xs">How do you start a project with us?</h3>
            <ol className="lv-steps">
              {GLANCE.start.map(([a, b], i) => (
                <li key={a}>
                  <small>{two(i + 1)}</small>
                  <span>
                    <b>{a}</b> {b}
                  </span>
                </li>
              ))}
            </ol>
            <DiscussLink source="home-glance" className="lv-btn lv-btn-ink" />
          </div>
        </section>

        <section className="lv-sec lv-in" id="services" aria-labelledby="services-title">
          <div className="lv-head">
            <div>
              <p className="lv-label">(06) — What we do</p>
              <Lines
                id="services-title"
                size="lg"
                lines={['Work that', '*runs* without', 'you chasing it']}
              />
            </div>
            <p>
              One team for the website, the app, the automation behind it and the support after it.
              Start with the part that costs you the most time.
            </p>
          </div>
          {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrolls sideways on phones */}
          <ul className="lv-trio" tabIndex={0} aria-label="Three things we take off your hands">
            {AI_CARDS.map((c, i) => (
              <li key={c.name} data-rise="" style={at(i)}>
                <span className="lv-tag lv-tag-hot">✦ {two(i + 1)}</span>
                <h3 className="lv-sm">{c.name}</h3>
                <p>{c.line}</p>
                <ul>
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <Explorer />
          <div className="lv-who">
            <h3 className="lv-sm">
              Who we <em>build for</em>
            </h3>
            <ul>
              {WHO_FOR.map((w, i) => (
                <li key={w} data-rise="" style={at(i)}>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lv-hot lv-sec" aria-labelledby="stack-title">
          <div className="lv-in">
            <div className="lv-split">
              <div>
                <p className="lv-label">(07) — Engineering</p>
                <Lines id="stack-title" lines={['Plain words,', '*serious*', 'engineering']} />
                <p className="lv-lede">
                  You talk about the problem in your own words. We handle the tools below, write it
                  down properly, and the code is yours.
                </p>
              </div>
              <Terminal />
            </div>
            <StackGrid />
          </div>
        </section>

        <Stages label="(08) — How it runs" />

        <section className="lv-sec lv-in" aria-labelledby="library-title">
          <div className="lv-head">
            <div>
              <p className="lv-label">(09) — Our own shelf</p>
              <Lines id="library-title" size="md" lines={['Ten systems,', '*ready* to adapt']} />
            </div>
            <div>
              <p>
                Built in-house to solve one problem well. Demo screens show sample data, and any of
                them can be the starting point for yours.
              </p>
              <Link className="lv-btn lv-btn-ink" href="/work#projects">
                Open the full list <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <ul className="lv-shelf">
            {LIBRARY.map((p, i) => (
              <li key={p.name} data-rise="" style={at(i % 5)}>
                <Link href="/work#projects">
                  <span className="lv-shelf-pic" style={{ backgroundColor: toneOf(p.image) }}>
                    <Image
                      src={p.image}
                      alt={altOf(p.image)}
                      fill
                      sizes="(max-width: 900px) 70vw, 460px"
                    />
                  </span>
                  <span className="lv-tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <small>{p.what}</small>
                  <dl>
                    {p.facts.map(([k, v]) => (
                      <div key={k}>
                        <dd>{v}</dd>
                        <dt>{k}</dt>
                      </div>
                    ))}
                  </dl>
                </Link>
              </li>
            ))}
          </ul>
          <div className="lv-big lv-dark" data-rise="">
            <div>
              <span className="lv-tag">Live client</span>
              <h3>
                <b data-count={DIRECT.count}>{DIRECT.count}</b>
                <span className="lv-sm">{DIRECT.title}</span>
              </h3>
              <p>{DIRECT.text}</p>
              <div className="lv-go">
                <Link className="lv-btn lv-btn-hot" href="/work/bangaru-vakili">
                  Read the story <span aria-hidden="true">↗</span>
                </Link>
                <a
                  className="lv-btn lv-btn-line"
                  href="https://order.bangaruvakili.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See it live
                </a>
              </div>
            </div>
            <div>
              <ul className="lv-ticks">
                {DIRECT.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="lv-sec lv-in lv-decoded" aria-labelledby="report-title">
          <div>
            <p className="lv-label">(10) — Instagram automation</p>
            <Lines id="report-title" size="md" lines={['Every', '*comment,*', 'answered']} />
            <p className="lv-lede">
              Instaauto watches the comments under your reels and sends the right DM within seconds.
              You see every message, every click and every order in one place.
            </p>
          </div>
          <Report />
        </section>

        <section className="lv-in lv-counts" aria-label="In numbers">
          <dl>
            {COUNTS.map((c, i) => (
              <div key={c.label}>
                <dt className="lv-label">{`(${two(i + 1)}) ${c.label}`}</dt>
                <dd>
                  <span data-count={c.value}>{c.value}</span>
                  <i>{c.suffix}</i>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {kind.length ? (
          <section className="lv-sec lv-kind" aria-labelledby="kind-title">
            <div className="lv-in">
              <p className="lv-label">(11) — Kind words</p>
              <Lines id="kind-title" lines={['Clients *say* it', 'better']} />
            </div>
            <div className="lv-loop">
              <div>
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy ? true : undefined}>
                    {kind.map((k) => (
                      <li key={k.text}>
                        {k.sample ? <span className="lv-tag">Sample, to replace</span> : null}
                        <blockquote>{k.text}</blockquote>
                        <p>
                          <i aria-hidden="true">{k.name[0]}</i>
                          <span>
                            <b>{k.name}</b>
                            <small>{k.role}</small>
                          </span>
                        </p>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <Faq items={HOME_FAQ} label={`(${kind.length ? 11 : 10}) \u2014 Questions`} />
        <script type="application/ld+json">{JSON.stringify(generateFaqJsonLd(HOME_FAQ))}</script>

        <FinalCall source="home-final" />
      </main>
      <Footer />
    </>
  );
}
