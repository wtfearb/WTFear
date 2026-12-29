import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Flow } from '@/components/live/Flow';
import { Lines } from '@/components/live/Lines';
import { Loop, lookStyle } from '@/components/live/Loop';
import { Crumb, Next, two } from '@/components/live/Parts';
import { DiscussButton } from '@/components/site/DiscussButton';
import { FinalCall } from '@/components/site/FinalCall';
import { TrackOnOpen } from '@/components/site/StoryEvent';
import { STORY_EVENT } from '@/lib/analytics/story-events';
import { PHOTOS, PHOTO_SIZE } from '@/lib/content/photos';
import { OWNERSHIP_LABEL, STORY_PROJECTS, getWorkProject } from '@/lib/content/work';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { SITE_URL } from '@/lib/site-config';
import type { Metadata } from 'next';
import Image from 'next/image';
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
    description: project.metaDescription,
    path: `/work/${project.slug}`,
    ogSlug: project.slug,
  });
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

  const heroImage = project.look ? undefined : project.images[0];
  const moreImages = project.images.slice(heroImage ? 1 : 0);
  const design = project.status === 'In design';
  const photo = PHOTOS[project.slug];
  return (
    <>
      <Header />
      <main id="main-content">
        <TrackOnOpen
          event={STORY_EVENT.caseStudyView}
          props={{ slug: project.slug, ownership: project.ownership }}
        />
        <article>
          <header className="lv-top lv-in lv-top-long lv-story">
            <Crumb to="Work" href="/work" here={project.name} />
            <p className="lv-tags">
              <span className="lv-tag lv-tag-hot">{OWNERSHIP_LABEL[project.ownership]}</span>
              {project.status ? <span className="lv-tag">{project.status}</span> : null}
            </p>
            <Lines as="h1" lines={[project.name]} />
            <div className="lv-top-say">
              <p>{project.headline}</p>
              {project.links.live ? (
                <a
                  className="lv-btn lv-btn-ink"
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit the live site <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </header>

          <section
            className="lv-dark lv-sheet lv-ifs"
            style={lookStyle(project.look)}
            aria-labelledby="what-if"
          >
            <div className="lv-in">
              <h2 id="what-if" className="lv-label">
                The what if
              </h2>
              <p className="lv-ask-big">{project.whatIf}</p>
              {project.look ? (
                <figure>
                  <Loop id={project.look} now />
                  <figcaption>What it does, in six seconds. Our drawing, sample data.</figcaption>
                </figure>
              ) : null}
              {heroImage ? (
                <figure>
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.width}
                    height={heroImage.height}
                    sizes="(min-width: 1520px) 1420px, 94vw"
                    priority
                  />
                  <figcaption>{heroImage.caption}</figcaption>
                </figure>
              ) : null}
            </div>
          </section>

          <section className="lv-in lv-sec lv-hurt" aria-labelledby="hurt-title">
            <Lines
              id="hurt-title"
              size="md"
              lines={['Where', design ? 'it *hurts*' : 'it *hurt*']}
            />
            <ul>
              {project.problemPoints.map((pt) => (
                <li key={pt} data-rise="">
                  {pt}
                </li>
              ))}
            </ul>
          </section>

          <section className="lv-in lv-sec lv-made" aria-labelledby="made-title">
            <div className="lv-head">
              <Lines id="made-title" size="md" lines={['How we', '*designed* it']} />
              <p>{project.solution}</p>
            </div>
            {photo ? (
              <figure className="lv-photo">
                <Image
                  src={photo.src}
                  style={{ backgroundColor: photo.tone }}
                  alt={photo.alt}
                  {...PHOTO_SIZE}
                  sizes="(min-width: 1520px) 1420px, 94vw"
                />
                <figcaption>
                  {project.ownership === 'client'
                    ? 'Sample screen: our drawing of how an order moves, not their app.'
                    : 'Sample screen. Our design, example names and numbers.'}
                </figcaption>
              </figure>
            ) : null}
            {project.flow ? (
              <figure className="lv-route" style={lookStyle(project.look)}>
                <Flow id={project.flow} />
                <figcaption>How it moves, step by step. Illustration.</figcaption>
              </figure>
            ) : null}
            <ol>
              {project.built.map((b, i) => (
                <li key={b.title} data-rise="">
                  <small>{two(i + 1)}</small>
                  <h3 className="lv-xs">{b.title}</h3>
                  <p>{b.detail}</p>
                </li>
              ))}
            </ol>
            {moreImages.length > 0 ? (
              <div className="lv-shots">
                {moreImages.map((img) => (
                  <figure key={img.src} data-tall={img.height > img.width || undefined}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes={
                        img.height > img.width
                          ? '(min-width: 900px) 20vw, 46vw'
                          : '(min-width: 900px) 62vw, 94vw'
                      }
                    />
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </section>

          <section className="lv-hot lv-sheet lv-now" aria-labelledby="now-title">
            <div className="lv-in">
              <Lines
                id="now-title"
                size="md"
                lines={design ? ['Where it', '*stands*'] : ['What it', 'does *today*']}
              />
              <ul>
                {project.result.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {design ? (
                <DiscussButton
                  source={`design-${project.slug}`}
                  variant="ink"
                  label="Want this first? Tell us"
                />
              ) : null}
            </div>
          </section>

          <section className="lv-in lv-sec lv-ask" aria-labelledby="engineering-title">
            <div>
              <p className="lv-label">For the technical reader</p>
              <h2 id="engineering-title" className="lv-md">
                How it is <em>{design ? 'planned' : 'engineered'}</em>
              </h2>
              <ul className="lv-tags" aria-label={design ? 'Planned with' : 'Built with'}>
                {[...project.languages, ...project.tools].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="lv-faq">
                {project.engineering.map((e, i) => (
                  <details key={e.title} name="eng" open={i === 0}>
                    <summary>
                      <h3>{e.title}</h3>
                    </summary>
                    <p>{e.detail}</p>
                  </details>
                ))}
              </div>
              {!design && !project.links.live && !project.links.repo ? (
                <p className="lv-lede">
                  No public link: it runs privately on the client&rsquo;s own accounts.
                </p>
              ) : null}
            </div>
          </section>

          <Next
            label="Keep looking"
            links={[
              ...STORY_PROJECTS.filter((p) => p.slug !== project.slug).map((p) => ({
                name: p.name,
                href: `/work/${p.slug}`,
              })),
              { name: 'All work', href: '/work' },
            ]}
          />
        </article>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        <FinalCall source={`work-${project.slug}`} />
      </main>
      <Footer />
    </>
  );
}
