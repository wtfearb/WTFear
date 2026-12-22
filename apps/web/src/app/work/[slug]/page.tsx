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
  children,
}: { title: string; children: React.ReactNode }): React.ReactElement {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-[var(--color-rule-strong)] py-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
      <h2 className="display-md m-0">{title}</h2>
      <div className="flex flex-col gap-5 text-[1.125rem] leading-relaxed">{children}</div>
    </section>
  );
}

/** Project story in the order of REQUIREMENTS 6.4: what if → problem → design → build → result → tools → links. */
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
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1">
        <TrackOnOpen
          event={STORY_EVENT.caseStudyView}
          props={{ slug: project.slug, ownership: project.ownership }}
        />
        <article>
          <header className="pt-10 md:pt-16">
            <div className="wrap">
              <nav aria-label="Breadcrumb" className="mb-10 text-[0.9375rem]">
                <ol className="m-0 flex list-none flex-wrap gap-2 p-0 text-[var(--color-body)]">
                  <li>
                    <Link href="/work" className="link-underline ring-brand">
                      Work
                    </Link>
                    <span aria-hidden="true"> /</span>
                  </li>
                  <li aria-current="page" className="text-[var(--color-ink)]">
                    {project.name}
                  </li>
                </ol>
              </nav>
              <OwnershipTag project={project} />
              <h1 className="display-xl m-0 mt-6 max-w-[16ch]">{project.name}</h1>
              <p className="lede m-0 mt-6 max-w-[40ch]">{project.headline}</p>
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink ring-brand mt-8"
                >
                  Visit the live site<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </header>

          {heroImage ? (
            <figure className="wrap m-0 mt-14">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                sizes="(min-width: 1240px) 1144px, 100vw"
                priority
                className="block h-auto w-full border border-[var(--color-rule-strong)] bg-white"
              />
              <figcaption className="mt-3 text-[0.9375rem] text-[var(--color-body)]">
                {heroImage.caption}
              </figcaption>
            </figure>
          ) : null}

          <div className="wrap mt-16">
            <Block title="The what if">
              <p className="m-0 text-[1.375rem] font-semibold leading-snug">{project.whatIf}</p>
            </Block>

            <Block title="The problem">
              <ul className="m-0 flex flex-col gap-3 pl-5">
                {project.problemPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Block>

            <Block title="How we designed the solution">
              <p className="m-0">{project.solution}</p>
            </Block>

            <Block title="What we built">
              <dl className="m-0 flex flex-col gap-5">
                {project.built.map((b) => (
                  <div key={b.title}>
                    <dt className="font-bold">{b.title}</dt>
                    <dd className="m-0 text-[var(--color-body)]">{b.detail}</dd>
                  </div>
                ))}
              </dl>
              {moreImages.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 items-start gap-6 sm:grid-cols-[2fr_1fr]">
                  {moreImages.map((img) => (
                    <figure key={img.src} className="m-0">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1024px) 480px, 100vw"
                        className="block h-auto w-full border border-[var(--color-rule-strong)] bg-white"
                      />
                      <figcaption className="mt-2 text-[0.9375rem] text-[var(--color-body)]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </Block>

            <Block title="How it is engineered">
              <dl className="m-0 flex flex-col gap-5">
                {project.engineering.map((e) => (
                  <div key={e.title}>
                    <dt className="font-bold">{e.title}</dt>
                    <dd className="m-0 text-[var(--color-body)]">{e.detail}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title="The result">
              <ul className="m-0 flex flex-col gap-3 pl-5">
                {project.result.map((r) => (
                  <li key={r}>{r}</li>
                ))}
                {project.placeholders.map((ph) => (
                  <li key={ph} className="font-semibold text-[var(--color-body)]">
                    {ph}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Languages and tools">
              <p className="m-0">
                <span className="font-bold">Languages:</span> {project.languages.join(', ')}
              </p>
              <p className="m-0">
                <span className="font-bold">Tools:</span> {project.tools.join(', ')}
              </p>
            </Block>

            <Block title="Links">
              <ul className="m-0 flex list-none flex-col gap-3 p-0 font-semibold">
                {project.links.live ? (
                  <li>
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline ring-brand"
                    >
                      {project.links.live.replace(/^https?:\/\//, '')}
                    </a>
                  </li>
                ) : null}
                {project.links.repo ? (
                  <li>
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline ring-brand"
                    >
                      Code on GitHub
                    </a>
                  </li>
                ) : null}
                {!project.links.live && !project.links.repo ? (
                  <li className="font-normal text-[var(--color-body)]">
                    No public link: it runs privately on the client&rsquo;s own accounts.
                  </li>
                ) : null}
                <li>
                  <Link href="/work" className="link-underline ring-brand">
                    Back to all work
                  </Link>
                </li>
              </ul>
            </Block>
          </div>
        </article>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        <div className="mt-16">
          <FinalCall source={`work-${project.slug}`} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
