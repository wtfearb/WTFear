import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { FinalCall } from '@/components/site/FinalCall';
import { TrackOnOpen } from '@/components/site/StoryEvent';
import { OwnershipTag } from '@/components/site/WorkRow';
import { STORY_EVENT } from '@/lib/analytics/story-events';
import { OWNERSHIP_LABEL, STORY_PROJECTS, getWorkProject } from '@/lib/content/work';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { SITE_URL } from '@/lib/site-config';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type React from 'react';

export function generateStaticParams(): { slug: string }[] {
  return STORY_PROJECTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}: ${OWNERSHIP_LABEL[project.ownership].toLowerCase()}`,
    description: `${project.headline} ${project.purpose}`,
    path: `/work/${project.slug}`,
    ogSlug: 'work',
  });
}

function Block({
  title,
  label,
  white = false,
  children,
}: {
  title: string;
  label: string;
  white?: boolean;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <section className={`band${white ? ' white' : ''}`}>
      <div className="wrap split">
        <div>
          <span className="badge">{label}</span>
          <h2
            className="h2"
            style={{ marginTop: 20, fontSize: 'clamp(1.75rem, 1.3rem + 1.4vw, 2.375rem)' }}
          >
            {title}
          </h2>
        </div>
        <div className="case-body">{children}</div>
      </div>
    </section>
  );
}

export default async function WorkProjectPage({
  params,
}: { params: Promise<{ slug: string }> }): Promise<React.ReactElement> {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) notFound();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.name,
        item: `${SITE_URL}/work/${project.slug}`,
      },
    ],
  };

  const [heroImage, ...moreImages] = project.images;
  return (
    <>
      <Header />
      <main id="main-content">
        <TrackOnOpen
          event={STORY_EVENT.caseStudyView}
          props={{ slug: project.slug, ownership: project.ownership }}
        />
        <article>
          <header className="page-head">
            <div className="wrap">
              <nav aria-label="Breadcrumb">
                <ol className="crumbs">
                  <li>
                    <Link href="/work">Work</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{project.name}</li>
                </ol>
              </nav>
              <OwnershipTag project={project} />
              <h1 style={{ marginTop: 20 }}>{project.name}</h1>
              <p className="lede">{project.headline}</p>
              <dl className="facts-table case-facts">
                <div>
                  <dt>Their what if</dt>
                  <dd>{project.whatIf}</dd>
                </div>
                {project.status ? (
                  <div>
                    <dt>Status</dt>
                    <dd>{project.status}</dd>
                  </div>
                ) : null}
                <div>
                  <dt>Built with</dt>
                  <dd>{[...project.languages, ...project.tools].join(', ')}</dd>
                </div>
              </dl>
              {project.links.live ? (
                <div className="actions" style={{ marginTop: 24 }}>
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ink"
                  >
                    Visit the live site
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </div>
              ) : null}
            </div>
          </header>
          {heroImage ? (
            <div className="band white" style={{ paddingBlock: 40 }}>
              <figure className="wrap">
                <div className="shot">
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.width}
                    height={heroImage.height}
                    sizes="(min-width: 1216px) 1152px, 100vw"
                    priority
                  />
                  <figcaption>{heroImage.caption}</figcaption>
                </div>
              </figure>
            </div>
          ) : null}
          <Block label="The problem" title="Where it hurt.">
            <ul className="case-list">
              {project.problemPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </Block>
          <Block label="The solution" title="How we designed it." white>
            <p className="prose">{project.solution}</p>
            <ol className="journey-5">
              {project.built.map((b) => (
                <li key={b.title}>
                  <b>{b.title}</b>
                  <p>{b.detail}</p>
                </li>
              ))}
            </ol>
            {moreImages.length > 0 ? (
              <div className="case-shots">
                {moreImages.map((img) => (
                  <figure key={img.src} className="shot">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(min-width: 900px) 420px, 100vw"
                    />
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </Block>
          <Block label="The result" title="What it does today.">
            <ul className="case-list">
              {project.result.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {project.placeholders.map((ph) => (
              <p key={ph} className="quote">
                {ph}
              </p>
            ))}
          </Block>
          <section className="band white" aria-labelledby="engineering-title">
            <div className="wrap">
              <details className="arch">
                <summary>
                  <h2 id="engineering-title" style={{ font: 'inherit' }}>
                    How it is engineered (for the technical reader)
                  </h2>
                </summary>
                <dl className="kv" style={{ margin: '0 24px 24px', borderTop: 0 }}>
                  {project.engineering.map((e) => (
                    <div key={e.title} style={{ display: 'contents' }}>
                      <dt>{e.title}</dt>
                      <dd>{e.detail}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <p className="case-links">
                {project.links.repo ? (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-link"
                  >
                    Code on GitHub<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ) : null}
                {!project.links.live && !project.links.repo ? (
                  <span>No public link: it runs privately on the client&rsquo;s own accounts.</span>
                ) : null}
                <Link href="/work" className="mono-link">
                  Back to all work
                </Link>
              </p>
            </div>
          </section>
        </article>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        <FinalCall source={`work-${project.slug}`} />
      </main>
      <Footer />
    </>
  );
}
