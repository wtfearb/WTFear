'use client';

import { GROUP_LABEL, type Ownership } from '@/lib/content/ownership';
import type React from 'react';
import { useMemo, useState } from 'react';
import { type ListedProject, WorkRow } from './WorkRow';

type OwnershipFilter = 'all' | Ownership;

/** Filter row for /work: All, Business, Tech, Open source, then by service (REQUIREMENTS 6.3). */
export function WorkFilter({
  projects,
}: { projects: readonly ListedProject[] }): React.ReactElement {
  const [ownership, setOwnership] = useState<OwnershipFilter>('all');
  const [service, setService] = useState<string>('all');
  // Rows animate in only after the visitor has used the filter, never on page load.
  const [touched, setTouched] = useState(false);

  const services = useMemo(
    () =>
      Array.from(new Set(projects.flatMap((p) => p.services))).sort((a, b) => a.localeCompare(b)),
    [projects]
  );

  const shown = projects.filter(
    (p) =>
      (ownership === 'all' || p.ownership === ownership) &&
      (service === 'all' || p.services.includes(service))
  );

  const ownershipOptions: readonly { id: OwnershipFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'client', label: GROUP_LABEL.client },
    { id: 'own', label: GROUP_LABEL.own },
    { id: 'open', label: GROUP_LABEL.open },
  ];

  return (
    <div>
      <div className="filters-bar">
        <fieldset className="filters">
          <legend className="visually-hidden">Show</legend>
          {ownershipOptions.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={ownership === o.id}
              onClick={() => {
                setTouched(true);
                setOwnership(o.id);
              }}
            >
              {o.label}
            </button>
          ))}
        </fieldset>
        <label className="filter-select">
          Service
          <select
            value={service}
            onChange={(e) => {
              setTouched(true);
              setService(e.target.value);
            }}
          >
            <option value="all">All services</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="filter-count" aria-live="polite">
        Showing {shown.length} of {projects.length}
      </p>
      <div className={`work-rows${touched ? ' filtered' : ''}`}>
        {shown.map((p) => (
          <WorkRow key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
