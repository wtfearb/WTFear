import { OWNERSHIP_LABEL } from '@/lib/content/ownership';
import type { WorkProject } from '@/lib/content/work';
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
  return (
    <span className={`own${project.ownership === 'client' ? '' : ' product'}`}>
      {OWNERSHIP_LABEL[project.ownership]}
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
  const hasStory = project.built.length > 0;
  return (
    <article className="work-row" id={project.slug}>
      <div>
        <OwnershipTag project={project} />
        {project.status ? <p className="tools">{project.status}</p> : null}
      </div>
      <div>
        <H>{project.name}</H>
        <p className="tools">{[...project.languages, ...project.tools.slice(0, 4)].join(', ')}</p>
      </div>
      <p>{project.purpose}</p>
      <ul>
        {hasStory ? (
          <li>
            <Link href={`/work/${project.slug}`} className="mono-link">
              Read the story<span className="visually-hidden">: {project.name}</span>
            </Link>
          </li>
        ) : null}
        {project.links.live ? (
          <li>
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-link"
            >
              {project.ownership === 'client' ? `Live: ${hostOf(project.links.live)}` : 'Live demo'}
              <span className="visually-hidden"> for {project.name} (opens in a new tab)</span>
            </a>
          </li>
        ) : null}
        {project.links.repo ? (
          <li>
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-link quiet"
            >
              Code on GitHub
              <span className="visually-hidden"> for {project.name} (opens in a new tab)</span>
            </a>
          </li>
        ) : null}
      </ul>
    </article>
  );
}
