import { cased } from '@/components/live/Lines';
import Link from '@/components/site/Link';
import { GROUP_LABEL, OWNERSHIP_LABEL } from '@/lib/content/ownership';
import { PHOTOS, PHOTO_SIZE } from '@/lib/content/photos';
import type { WorkProject } from '@/lib/content/work';
import Image from 'next/image';
import type React from 'react';

/** What a row needs. Team notes (`placeholders`) never leave the server. */
export type ListedProject = Omit<WorkProject, 'placeholders'>;

function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function OwnershipTag({ project }: { project: ListedProject }): React.ReactElement {
  return (
    <span className={`own${project.ownership === 'client' ? '' : ' product'}`}>
      {GROUP_LABEL[project.ownership]}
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
}: { project: ListedProject; headingLevel?: 'h2' | 'h3' }): React.ReactElement {
  const H = headingLevel;
  const hasStory = project.built.length > 0;
  const photo = PHOTOS[project.slug];
  return (
    <article className="work-row" id={project.slug} data-photo={photo ? '' : undefined}>
      {photo ? (
        <Image
          className="work-pic"
          src={photo.src}
          alt={photo.alt}
          style={{ backgroundColor: photo.tone }}
          {...PHOTO_SIZE}
          sizes="(max-width: 900px) 66vw, 300px"
        />
      ) : null}
      <div>
        <OwnershipTag project={project} />
        <p className="tools">
          {[OWNERSHIP_LABEL[project.ownership], project.status].filter(Boolean).join('. ')}
        </p>
      </div>
      <div>
        <H>{cased(project.name)}</H>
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
