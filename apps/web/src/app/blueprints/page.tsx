import { Drawing } from '@/components/blueprints/Drawing';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Lines, cased } from '@/components/live/Lines';
import { PageHead, at, two } from '@/components/live/Parts';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import { shareImage } from '@/lib/og/og-registry';
import { generateBlueprintsCatalogJsonLd } from '@/lib/schema/json-ld';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import type { Metadata } from 'next';
import type React from 'react';

const ENGINEERING_PRINCIPLES: readonly { readonly title: string; readonly detail: string }[] = [
  {
    title: 'End to end',
    detail: 'One team from the first question to the system running in production and after.',
  },
  {
    title: 'Client-owned',
    detail: 'The code is yours, documented, with a handover your team can work with.',
  },
  {
    title: 'Human-led',
    detail: 'Automation and AI do the repetitive work; people approve the decisions that matter.',
  },
  {
    title: 'Built to evolve',
    detail: 'Systems designed to change as the business grows, not to be rebuilt.',
  },
];

export const metadata: Metadata = {
  title: 'AI & Distributed Engineering Blueprints',
  description:
    'Reference architectures for governed RAG triage agents, multi-tenant Postgres SaaS portals, and distributed integration pipelines.',
  alternates: {
    canonical: '/blueprints',
  },
  openGraph: {
    title: 'AI & Distributed Engineering Blueprints',
    description:
      'Reference architectures for governed RAG triage agents, multi-tenant Postgres SaaS portals, and distributed integration pipelines.',
    url: '/blueprints',
    siteName: 'WTFearB',
    type: 'website',
    images: [
      {
        url: shareImage('blueprints'),
        width: 1200,
        height: 630,
        alt: 'WTFearB AI & Distributed Engineering Blueprints',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Distributed Engineering Blueprints',
    description:
      'Reference architectures for governed RAG triage agents, multi-tenant Postgres SaaS portals, and distributed integration pipelines.',
    images: [shareImage('blueprints')],
  },
};

export default function BlueprintsIndexPage(): React.ReactElement {
  const jsonLd = generateBlueprintsCatalogJsonLd();

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <Header />
      <main id="main-content">
        <PageHead
          label="(Blueprints) — For the technical reader"
          lines={['Drawn', '*before* built']}
        >
          <p>
            Three reference designs for AI agents, business portals and event-driven backends, with
            their boundaries, failure modes and the targets we would test against. They are our own
            drawings, not client projects.
          </p>
          <nav className="lv-jump" aria-label="On this page">
            {BLUEPRINT_CATALOG.map((b) => (
              <a key={b.id} href={`#bp-${b.id}`}>
                {b.badge
                  .toLowerCase()
                  .replace(/^\w/, (c) => c.toUpperCase())
                  .replace('Ai', 'AI')
                  .replace('Saas', 'SaaS')}
              </a>
            ))}
            <a href="#bp-matrix">Which one fits</a>
          </nav>
        </PageHead>

        <div className="lv-draw lv-dark lv-sheet">
          <div className="lv-in">
            {BLUEPRINT_CATALOG.map((b, i) => (
              <section key={b.id} id={`bp-${b.id}`} aria-labelledby={`${b.id}-title`}>
                <div>
                  <p className="lv-label">
                    Sheet {two(i + 1)} / {two(BLUEPRINT_CATALOG.length)} · {b.badge}
                  </p>
                  <h2 id={`${b.id}-title`} className="lv-md">
                    {cased(b.title)}
                  </h2>
                  <p>{b.summary}</p>
                  <p>{b.problemStatement}</p>
                  <Link className="lv-btn lv-btn-paper" href={`/blueprints/${b.id}`}>
                    Open the drawing <span aria-hidden="true">→</span>
                    <span className="visually-hidden">: {b.title}</span>
                  </Link>
                </div>
                <Drawing blueprint={b} />
              </section>
            ))}
          </div>
        </div>

        <section className="lv-in lv-sec" aria-labelledby="principles-title">
          <div className="lv-head">
            <Lines id="principles-title" size="md" lines={['Four rules', 'we *keep*']} />
            <p>They hold for a one-page site and for a system with five portals.</p>
          </div>
          <ul className="lv-four">
            {ENGINEERING_PRINCIPLES.map((pr, i) => (
              <li key={pr.title} data-rise="" style={at(i)}>
                <small>{two(i + 1)}</small>
                <h3 className="lv-xs">{pr.title}</h3>
                <p>{pr.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="bp-matrix" className="lv-in lv-sec" aria-labelledby="matrix-title">
          <div className="lv-head">
            <Lines id="matrix-title" size="md" lines={['Which one', '*fits* you']} />
            <p>Start from the problem in the second column, not from the technology.</p>
          </div>
          <table className="bp-table lv-fits">
            <thead>
              <tr>
                <th scope="col">Blueprint</th>
                <th scope="col">Problem it solves</th>
                <th scope="col">How we check it</th>
                <th scope="col">Built with</th>
              </tr>
            </thead>
            <tbody>
              {BLUEPRINT_CATALOG.map((b) => (
                <tr key={b.id}>
                  <th scope="row">
                    <Link href={`/blueprints/${b.id}`}>{b.title}</Link>
                  </th>
                  <td>{b.problemStatement}</td>
                  <td>{b.verificationGate}</td>
                  <td>{b.stack.slice(0, 4).join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <FinalCall source="blueprints-final" />
      </main>
      <Footer />
    </>
  );
}
