import { OWNERSHIP_LABEL, STORY_PROJECTS, type WorkProject } from '@/lib/content/work';
import Link from 'next/link';
import type React from 'react';

function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function OwnershipTag({ project }: { project: WorkProject }): React.ReactElement {
  const isClient = project.ownership === 'client';
  return (
    <span className="flex flex-wrap items-center gap-2 text-[0.875rem] font-bold">
      <span
        className={`inline-flex min-h-[28px] items-center px-2.5 ${
          isClient
            ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
            : 'border border-[var(--color-ink)]'
        }`}
      >
        {OWNERSHIP_LABEL[project.ownership]}
      </span>
      {project.status ? <span className="text-[var(--color-body)]">{project.status}</span> : null}
    </span>
  );
}

/**
 * One line of work: label, purpose, languages and tools, links
 * (REQUIREMENTS 6.1 item 8 and 6.3 item 3).
 */
export function WorkRow({
  project,
  headingLevel = 'h3',
}: { project: WorkProject; headingLevel?: 'h2' | 'h3' }): React.ReactElement {
  const H = headingLevel;
  const hasStory = STORY_PROJECTS.some((p) => p.slug === project.slug);
  return (
    <article className="grid grid-cols-1 gap-4 border-t border-[var(--color-rule-strong)] py-8 md:grid-cols-[4fr_5fr_3fr] md:gap-10">
      <div className="flex flex-col gap-3">
        <OwnershipTag project={project} />
        <H className="m-0 text-[1.625rem] font-bold leading-tight tracking-[-0.015em]">
          {hasStory ? (
            <Link
              href={`/work/${project.slug}`}
              className="ring-brand hover:underline hover:underline-offset-4"
            >
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </H>
      </div>
      <div className="flex flex-col gap-3">
        <p className="m-0 text-[1.0625rem] leading-relaxed">{project.purpose}</p>
        <p className="m-0 text-[0.9375rem] text-[var(--color-body)]">
          <span className="font-semibold text-[var(--color-ink)]">Languages:</span>{' '}
          {project.languages.join(', ')}
          <span aria-hidden="true"> · </span>
          <span className="font-semibold text-[var(--color-ink)]">Tools:</span>{' '}
          {project.tools.slice(0, 5).join(', ')}
        </p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[1rem] font-semibold">
        {hasStory ? (
          <li>
            <Link href={`/work/${project.slug}`} className="link-underline ring-brand">
              Read the story
            </Link>
          </li>
        ) : null}
        {project.links.live ? (
          <li>
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline ring-brand"
            >
              {project.ownership === 'client'
                ? `Live: ${hostOf(project.links.live)}`
                : 'Try the live demo'}
              <span className="sr-only"> (opens in a new tab)</span>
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
              <span className="sr-only"> for {project.name} (opens in a new tab)</span>
            </a>
          </li>
        ) : null}
      </ul>
    </article>
  );
}
