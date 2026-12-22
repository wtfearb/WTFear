import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { Faq } from '@/components/site/Faq';
import { FinalCall } from '@/components/site/FinalCall';
import { HeroQuestions } from '@/components/site/HeroQuestions';
import { OwnershipTag, WorkRow } from '@/components/site/WorkRow';
import { BRAND_NAME_FAQ } from '@/lib/brand';
import {
  APPROACH,
  CAPABILITIES,
  ENGAGEMENT,
  HERO,
  HERO_QUESTIONS,
  HOME_FAQ,
  PROBLEMS,
  PROCESS,
  TURN,
} from '@/lib/content/home';
import { STORY_PROJECTS, WORK_PROJECTS } from '@/lib/content/work';
import { generateFaqJsonLd } from '@/lib/schema/json-ld';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';

/**
 * Home: the scroll story in the order of docs/REQUIREMENTS.md section 6.1.
 * question → turn → way → proof → invitation. No blueprints or architecture here.
 */
export default function HomePage(): React.ReactElement {
  // The schema leads with the brand question, so the page shows it too.
  const faqJsonLd = generateFaqJsonLd(HOME_FAQ);
  const workPreview = WORK_PROJECTS.slice(0, 6);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1">
        {/* 1. Hero: the question */}
        <section aria-labelledby="hero-title" className="pt-14 md:pt-24">
          <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
            <div className="flex flex-col gap-8">
              <h1 id="hero-title" className="display-xl m-0">
                {HERO.headline}
              </h1>
              <p className="lede m-0 max-w-[36ch]">{HERO.agenda}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <DiscussButton source="home-hero" size="lg" />
                <Link
                  href={HERO.secondaryHref}
                  className="link-underline ring-brand text-[1.0625rem] font-semibold"
                >
                  {HERO.secondaryLabel}
                </Link>
              </div>
            </div>
            <div className="border-l-2 border-[var(--color-ink)] pl-6 lg:mb-2">
              <HeroQuestions questions={HERO_QUESTIONS} />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mt-16 overflow-hidden border-t border-[var(--color-rule)] md:mt-20"
          >
            <div
              className="wrap select-none whitespace-nowrap pb-1 pt-5 font-black leading-[0.86] tracking-[-0.05em] text-transparent"
              style={{
                fontSize: 'clamp(6rem, 18vw, 16rem)',
                fontVariationSettings: "'wdth' 125",
                WebkitTextStroke: '2px var(--color-ink)',
              }}
            >
              what if
              <span className="q-mark" style={{ WebkitTextStroke: '0' }}>
                ?
              </span>
            </div>
          </div>
        </section>

        {/* 2. The turn */}
        <section aria-labelledby="turn-title" className="on-night section">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 id="turn-title" className="display-lg m-0">
              {TURN.heading}
            </h2>
            <div className="flex max-w-[40rem] flex-col gap-5 text-[1.25rem] leading-relaxed text-[var(--color-night-body)]">
              {TURN.paragraphs.map((p) => (
                <p key={p} className="m-0">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 3. From frustrated problems to structured solutions */}
        <section aria-labelledby="problems-title" className="section">
          <div className="wrap">
            <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-[7fr_5fr] lg:items-end">
              <h2 id="problems-title" className="display-lg m-0">
                {PROBLEMS.heading}
              </h2>
              <p className="prose-body m-0 lg:text-right">{PROBLEMS.intro}</p>
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2 lg:grid-cols-3">
              {PROBLEMS.tiles.map((t) => (
                <li
                  key={t.title}
                  className="flex flex-col gap-3 border-t-2 border-[var(--color-ink)] pb-10 pt-6"
                >
                  <h3 className="m-0 text-[1.5rem] font-bold tracking-[-0.01em]">{t.title}</h3>
                  <p className="m-0 text-[1.0625rem] italic leading-relaxed">{t.frustration}</p>
                  <p className="prose-body m-0">{t.solution}</p>
                  <Link
                    href={t.href}
                    className="link-underline ring-brand mt-auto pt-2 text-[1rem] font-semibold"
                  >
                    See how we solve it<span className="sr-only">: {t.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Six capabilities */}
        <section aria-labelledby="capabilities-title" className="section bg-[var(--color-mist)]">
          <div className="wrap">
            <h2 id="capabilities-title" className="display-lg m-0 max-w-[18ch]">
              {CAPABILITIES.heading}
            </h2>
            <p className="lede m-0 mt-5 max-w-[40ch] text-[var(--color-body)]">
              {CAPABILITIES.subline}
            </p>
            <ol className="m-0 mt-14 grid list-none grid-cols-1 gap-x-12 p-0 lg:grid-cols-2">
              {CAPABILITIES.items.map((c, i) => (
                <li
                  key={c.name}
                  className="flex flex-col gap-4 border-t border-[var(--color-rule-strong)] py-8"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="text-[1rem] font-bold tabular-nums text-[var(--color-body)]"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="m-0 text-[1.625rem] font-bold leading-tight tracking-[-0.015em]">
                      {c.name}
                    </h3>
                  </div>
                  <p className="m-0 text-[1.0625rem] leading-relaxed">{c.what}</p>
                  <dl className="m-0 grid grid-cols-1 gap-3 text-[1rem] sm:grid-cols-[8.5rem_1fr]">
                    <dt className="font-bold">Who it is for</dt>
                    <dd className="m-0 text-[var(--color-body)]">{c.forWho}</dd>
                    <dt className="font-bold">For example</dt>
                    <dd className="m-0 text-[var(--color-body)]">{c.example}</dd>
                    <dt className="font-bold">First step</dt>
                    <dd className="m-0 text-[var(--color-body)]">{c.firstStep}</dd>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Our approach */}
        <section id="how-we-work" aria-labelledby="approach-title" className="section scroll-mt-24">
          <div className="wrap">
            <h2 id="approach-title" className="display-lg m-0">
              {APPROACH.heading}
            </h2>
            <p className="prose-body m-0 mt-4 max-w-[40ch]">{APPROACH.intro}</p>
            <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {APPROACH.steps.map((s, i) => (
                <li key={s.title} className="relative flex flex-col gap-3 lg:pr-6">
                  <span
                    aria-hidden="true"
                    className="text-[3.5rem] font-extrabold leading-none text-[var(--color-vermilion)]"
                    style={{ fontVariationSettings: "'wdth' 125" }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="m-0 text-[1.3125rem] font-bold leading-snug">{s.title}</h3>
                  <p className="prose-body m-0">{s.detail}</p>
                  {i < APPROACH.steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-4 hidden text-[1.75rem] lg:block"
                    >
                      &rarr;
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. From questions to solutions */}
        <section aria-labelledby="process-title" className="section on-night">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-16">
              <h2 id="process-title" className="display-lg m-0">
                {PROCESS.heading}
              </h2>
              <p className="m-0 max-w-[40rem] text-[1.125rem] leading-relaxed text-[var(--color-night-body)]">
                {PROCESS.intro}
              </p>
            </div>
            <ol className="m-0 mt-14 grid list-none grid-cols-1 p-0 md:grid-cols-5">
              {PROCESS.stages.map((st, i) => (
                <li
                  key={st.name}
                  className="flex flex-col gap-3 border-t border-[#52525B] py-6 md:pr-5"
                >
                  <span className="text-[0.875rem] font-bold uppercase tracking-[0.08em] text-[#A1A1AA]">
                    Stage {i + 1}
                  </span>
                  <h3 className="m-0 text-[1.25rem] font-bold leading-snug">{st.name}</h3>
                  <p className="m-0 text-[1rem] leading-relaxed text-[var(--color-night-body)]">
                    {st.detail}
                  </p>
                  <p className="m-0 mt-auto text-[1rem] font-semibold">
                    You get: {st.gets.toLowerCase()}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. Case study scenarios */}
        <section aria-labelledby="stories-title" className="section">
          <div className="wrap">
            <h2 id="stories-title" className="display-lg m-0 max-w-[20ch]">
              What ifs we made work
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
              {STORY_PROJECTS.map((p) => (
                <article key={p.slug} className="flex flex-col gap-5">
                  {p.images[0] ? (
                    <Link
                      href={`/work/${p.slug}`}
                      className="ring-brand block border border-[var(--color-rule-strong)] bg-white"
                    >
                      <Image
                        src={p.images[0].src}
                        alt={p.images[0].alt}
                        width={p.images[0].width}
                        height={p.images[0].height}
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="block h-auto w-full"
                      />
                    </Link>
                  ) : null}
                  <OwnershipTag project={p} />
                  <h3 className="m-0 text-[1.75rem] font-bold leading-tight tracking-[-0.015em]">
                    <Link
                      href={`/work/${p.slug}`}
                      className="ring-brand hover:underline hover:underline-offset-4"
                    >
                      {p.name}
                    </Link>
                  </h3>
                  <dl className="m-0 flex flex-col gap-4 text-[1.0625rem] leading-relaxed">
                    <div>
                      <dt className="font-bold">The what if</dt>
                      <dd className="m-0 text-[var(--color-body)]">{p.whatIf}</dd>
                    </div>
                    <div>
                      <dt className="font-bold">What we built</dt>
                      <dd className="m-0 text-[var(--color-body)]">{p.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-bold">Where it stands</dt>
                      <dd className="m-0 text-[var(--color-body)]">{p.result[0]}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/work/${p.slug}`}
                    className="link-underline ring-brand text-[1.0625rem] font-semibold"
                  >
                    Read the full story<span className="sr-only">: {p.name}</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Work That Speaks Through Execution */}
        <section aria-labelledby="work-title" className="section bg-[var(--color-mist)]">
          <div className="wrap">
            <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-[7fr_5fr] lg:items-end">
              <h2 id="work-title" className="display-lg m-0">
                Work That Speaks Through Execution.
              </h2>
              <p className="prose-body m-0">
                Client work first, then our own products. Every project says which it is, what it is
                built with and where you can see it.
              </p>
            </div>
            <div className="border-b border-[var(--color-rule-strong)]">
              {workPreview.map((p) => (
                <WorkRow key={p.slug} project={p} />
              ))}
            </div>
            <Link href="/work" className="btn btn-ink ring-brand mt-10">
              See all {WORK_PROJECTS.length} projects
            </Link>
          </div>
        </section>

        {/* 9. Engineering That Moves With Your Ambition */}
        <section aria-labelledby="engage-title" className="section">
          <div className="wrap">
            <h2 id="engage-title" className="display-lg m-0 max-w-[18ch]">
              {ENGAGEMENT.heading}
            </h2>
            <p className="lede m-0 mt-5 max-w-[40ch] text-[var(--color-body)]">
              {ENGAGEMENT.intro}
            </p>
            <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-2 lg:grid-cols-4">
              {ENGAGEMENT.options.map((o) => (
                <li
                  key={o.name}
                  className="flex flex-col gap-3 border-t-2 border-[var(--color-ink)] pb-8 pt-5"
                >
                  <h3 className="m-0 text-[1.3125rem] font-bold leading-snug">{o.name}</h3>
                  <p className="m-0 text-[1rem] leading-relaxed">
                    <span className="font-semibold">Best for:</span>{' '}
                    <span className="text-[var(--color-body)]">{o.bestFor}</span>
                  </p>
                  <p className="m-0 text-[1rem] leading-relaxed">
                    <span className="font-semibold">You get:</span>{' '}
                    <span className="text-[var(--color-body)]">{o.youGet}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="prose-body m-0 mt-4 max-w-[60ch] border-l-4 border-[var(--color-rule-strong)] pl-4 text-[0.9375rem]">
              {ENGAGEMENT.priceNote}
            </p>
          </div>
        </section>

        {/* 10. FAQ */}
        <div className="border-t border-[var(--color-rule)]">
          <Faq items={[BRAND_NAME_FAQ, ...HOME_FAQ]} />
        </div>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

        {/* 11. The invitation */}
        <FinalCall source="home-final" />
      </main>
      <Footer />
    </div>
  );
}
