import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { BRAND_FULL_NAME, BRAND_NAME } from '@/lib/brand';
import { HERO, TURN } from '@/lib/content/home';
import { generateAboutJsonLd } from '@/lib/schema/json-ld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { LINKEDIN_URL } from '@/lib/site-config';
import type { Metadata } from 'next';
import Link from 'next/link';
import type React from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'About WTFearB (What The Fear Brains)',
  description:
    'Why WTFearB exists: "what if" is the question that stops people starting and businesses scaling. We push the limits with you so your what if works. Hyderabad, India.',
  path: '/about',
  ogSlug: 'about',
});

/**
 * Founder and company facts are placeholders until falcon supplies them
 * (plan questionnaire B2, B4, B5, B6). Nothing here is invented.
 */
const FOUNDER = {
  name: '[to confirm: founder name]',
  role: '[to confirm: founder role]',
  bio: '[to confirm: two or three lines about the founder, in their words]',
  linkedIn: '[to confirm: founder LinkedIn]',
  started: '[to confirm: year WTFearB started]',
} as const;

const COUNT_ON: readonly { readonly title: string; readonly detail: string }[] = [
  {
    title: 'Plain words',
    detail: 'We explain options and trade-offs so a non-engineer can decide with confidence.',
  },
  {
    title: 'People stay in charge',
    detail: 'Automation does the repetitive work; a person approves what matters.',
  },
  {
    title: 'One team, end to end',
    detail: 'From the first conversation through launch and the support after it.',
  },
  {
    title: 'A documented handover',
    detail: 'You get the code, the documentation and clear ownership terms in writing.',
  },
];

export default function AboutPage(): React.ReactElement {
  const jsonLd = generateAboutJsonLd();
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1">
        <section aria-labelledby="about-title" className="pt-14 md:pt-24">
          <div className="wrap">
            <p className="eyebrow m-0">About {BRAND_NAME}</p>
            <h1 id="about-title" className="display-xl m-0 mt-4 max-w-[14ch]">
              {BRAND_FULL_NAME}.
            </h1>
            <p className="lede m-0 mt-6 max-w-[46ch]">
              &ldquo;What if&rdquo; is the question that stops people from starting and stops
              businesses from scaling. We exist to push past that fear, together with you.
            </p>
          </div>
        </section>

        <section aria-labelledby="why-title" className="section">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 id="why-title" className="display-lg m-0">
              Why we exist
            </h2>
            <div className="flex max-w-[40rem] flex-col gap-5 text-[1.1875rem] leading-relaxed">
              {TURN.paragraphs.map((p) => (
                <p key={p} className="m-0">
                  {p}
                </p>
              ))}
              <p className="m-0">
                The name says it: <strong>W</strong>hat <strong>T</strong>he <strong>F</strong>ear{' '}
                <strong>B</strong>
                rains. The fear is real. So are the brains to get past it.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="agenda-title" className="section on-night">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 id="agenda-title" className="display-lg m-0">
              The agenda
            </h2>
            <p className="m-0 max-w-[36ch] text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-tight">
              Make &lsquo;what if&rsquo; work. {HERO.agenda}
            </p>
          </div>
        </section>

        <section aria-labelledby="who-title" className="section">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 id="who-title" className="display-lg m-0">
              Who is behind it
            </h2>
            <div className="flex flex-col gap-4 text-[1.125rem]">
              <p className="m-0 text-[1.5rem] font-bold">{FOUNDER.name}</p>
              <p className="m-0 text-[var(--color-body)]">{FOUNDER.role}</p>
              <p className="m-0 text-[var(--color-body)]">{FOUNDER.bio}</p>
              <p className="m-0 text-[var(--color-body)]">{FOUNDER.linkedIn}</p>
              <p className="m-0 text-[var(--color-body)]">Started: {FOUNDER.started}</p>
              <p className="m-0">
                Company updates:{' '}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline ring-brand"
                >
                  WTFearB on LinkedIn
                </a>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="where-title" className="section bg-[var(--color-mist)]">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <h2 id="where-title" className="display-lg m-0">
              Where we are, who we work with
            </h2>
            <div className="flex flex-col gap-4 text-[1.125rem] leading-relaxed">
              <p className="m-0">
                We are based in Hyderabad, India. We work with business owners, startup founders and
                individuals who have a tech problem and want it solved properly, most of whom are
                not engineers.
              </p>
              <p className="m-0">
                Our first named client story is a family restaurant in Nalgonda that now runs its
                own ordering and delivery system.{' '}
                <Link
                  href="/work/bangaru-vakili"
                  className="link-underline ring-brand font-semibold"
                >
                  Read the Bangaru Vakili story
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="count-title" className="section">
          <div className="wrap">
            <h2 id="count-title" className="display-lg m-0">
              What you can count on
            </h2>
            <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-2 lg:grid-cols-4">
              {COUNT_ON.map((c) => (
                <li
                  key={c.title}
                  className="flex flex-col gap-2 border-t-2 border-[var(--color-ink)] pb-8 pt-5"
                >
                  <h3 className="m-0 text-[1.3125rem] font-bold">{c.title}</h3>
                  <p className="prose-body m-0">{c.detail}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <DiscussButton source="about" variant="ink" />
            </div>
          </div>
        </section>

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <FinalCall source="about-final" />
      </main>
      <Footer />
    </div>
  );
}
