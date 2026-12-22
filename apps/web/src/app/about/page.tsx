import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { Illus } from '@/components/site/Illus';
import { BRAND_FULL_NAME, BRAND_NAME } from '@/lib/brand';
import { HERO, TURN } from '@/lib/content/home';
import type { IllusKey } from '@/lib/illus';
import { generateAboutJsonLd } from '@/lib/schema/json-ld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import {
  LINKEDIN_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/site-config';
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
 * Founder and company facts are waiting on falcon (plan questionnaire B2, B4,
 * B5, B6). Each block stays hidden until its fact is filled in here; nothing
 * is invented and no placeholder text is shown to visitors.
 */
const FOUNDER: {
  readonly name: string | null;
  readonly role: string | null;
  readonly bio: string | null;
  readonly photo: string | null;
  readonly started: string | null;
  readonly registeredAs: string | null;
} = {
  name: null,
  role: null,
  bio: null,
  photo: null,
  started: null,
  registeredAs: 'WTFearB', // company name confirmed by falcon, 22 December 2026
};

const COUNT_ON: readonly {
  readonly title: string;
  readonly detail: string;
  readonly illus: IllusKey;
}[] = [
  {
    title: 'Plain words',
    illus: 'plan',
    detail: 'We explain options and trade-offs so a non-engineer can decide with confidence.',
  },
  {
    title: 'People stay in charge',
    illus: 'human',
    detail: 'Automation does the repetitive work; a person approves what matters.',
  },
  {
    title: 'One team, end to end',
    illus: 'stack',
    detail: 'From the first conversation through launch and the support after it.',
  },
  {
    title: 'A documented handover',
    illus: 'owned',
    detail: 'You get the code, the documentation and clear ownership terms in writing.',
  },
];

export default function AboutPage(): React.ReactElement {
  const jsonLd = generateAboutJsonLd();
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-head" aria-labelledby="about-title">
          <div className="wrap">
            <span className="badge">About {BRAND_NAME}</span>
            <h1 id="about-title">{BRAND_FULL_NAME}.</h1>
            <p className="lede">
              That&rsquo;s what {BRAND_NAME} stands for. &ldquo;What if&rdquo; is the question that
              stops people from starting and stops businesses from scaling. Our agenda: make
              &lsquo;what if&rsquo; work. {HERO.agenda}
            </p>
          </div>
        </section>

        <section className="band white" aria-labelledby="why-title">
          <div className="wrap turn">
            <div>
              <span className="badge">Why we exist</span>
              <h2 id="why-title" className="h2" style={{ marginTop: 20 }}>
                The fear is real. So are the brains to get past it.
              </h2>
            </div>
            <div>
              {TURN.paragraphs.map((p) => (
                <p key={p} className="prose">
                  {p}
                </p>
              ))}
              <p className="promise">{TURN.promise}</p>
            </div>
          </div>
        </section>

        {FOUNDER.name ? (
          <section className="band" aria-labelledby="who-title">
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <span className="badge">The founder</span>
                  <h2 id="who-title" className="h2">
                    Who you&rsquo;ll work with.
                  </h2>
                </div>
                <p className="side-note">
                  The people who plan your project build it and look after it.
                </p>
              </div>
              <div className="founder">
                {FOUNDER.photo ? (
                  <img className="slot" src={FOUNDER.photo} alt={FOUNDER.name} />
                ) : null}
                <div>
                  {FOUNDER.bio ? <blockquote>{FOUNDER.bio}</blockquote> : null}
                  <p className="who">
                    {FOUNDER.name}
                    {FOUNDER.role ? `, ${FOUNDER.role}` : ''}.{' '}
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                      WTFearB on LinkedIn
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="band white" aria-labelledby="facts-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">The company</span>
                <h2 id="facts-title" className="h2">
                  The facts people check.
                </h2>
              </div>
              <p className="side-note">Where we are, who we work with and how to reach us.</p>
            </div>
            <dl className="facts-table">
              <div>
                <dt>Name</dt>
                <dd>
                  {BRAND_NAME}, short for {BRAND_FULL_NAME}
                </dd>
              </div>
              {FOUNDER.registeredAs ? (
                <div>
                  <dt>Company name</dt>
                  <dd>{FOUNDER.registeredAs}</dd>
                </div>
              ) : null}
              {FOUNDER.started ? (
                <div>
                  <dt>Started</dt>
                  <dd>{FOUNDER.started}</dd>
                </div>
              ) : null}
              <div>
                <dt>Where</dt>
                <dd>
                  Serves Hyderabad, India. We also work with businesses elsewhere, such as{' '}
                  <Link href="/work/bangaru-vakili">Bangaru Vakili in Nalgonda</Link>.
                </dd>
              </div>
              <div>
                <dt>Who we work with</dt>
                <dd>
                  Business owners, startup founders and individuals with a tech problem, most of
                  them not engineers.
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a> for new projects,{' '}
                  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> for support, WhatsApp{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="band" aria-labelledby="count-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="badge">What you can count on</span>
                <h2 id="count-title" className="h2">
                  How we treat your project.
                </h2>
              </div>
              <p className="side-note">The same on every project, whatever its size.</p>
            </div>
            <ul className="principles">
              {COUNT_ON.map((c) => (
                <li key={c.title} className="card">
                  <h3>{c.title}</h3>
                  <Illus name={c.illus} />
                  <p className="fix">{c.detail}</p>
                </li>
              ))}
            </ul>
            <div className="actions" style={{ marginTop: 24 }}>
              <DiscussButton source="about" />
            </div>
          </div>
        </section>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <FinalCall source="about-final" />
      </main>
      <Footer />
    </>
  );
}
