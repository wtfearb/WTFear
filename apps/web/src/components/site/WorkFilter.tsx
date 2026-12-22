'use client';

import { OWNERSHIP_LABEL, type Ownership, type WorkProject } from '@/lib/content/work';
import type React from 'react';
import { useMemo, useState } from 'react';
import { WorkRow } from './WorkRow';

type OwnershipFilter = 'all' | Ownership;

/** Filter row for /work: All, Client work, Our products, then by service (REQUIREMENTS 6.3). */
export function WorkFilter({ projects }: { projects: readonly WorkProject[] }): React.ReactElement {
  const [ownership, setOwnership] = useState<OwnershipFilter>('all');
  const [service, setService] = useState<string>('all');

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
    { id: 'client', label: OWNERSHIP_LABEL.client },
    { id: 'own', label: 'Our products' },
  ];

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
          <legend className="sr-only">Show</legend>
          {ownershipOptions.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={ownership === o.id}
              onClick={() => setOwnership(o.id)}
              className={`ring-brand min-h-[44px] rounded-full border px-4 text-[0.9375rem] font-semibold ${
                ownership === o.id
                  ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                  : 'border-[var(--color-rule-strong)] bg-white'
              }`}
            >
              {o.label}
            </button>
          ))}
        </fieldset>
        <label className="flex items-center gap-3 text-[1rem] font-semibold">
          Service
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="ring-brand min-h-[44px] rounded-[2px] border border-[var(--color-rule-strong)] bg-white px-3 font-normal"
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
      <p className="mt-6 text-[0.9375rem] text-[var(--color-body)]" aria-live="polite">
        Showing {shown.length} of {projects.length}
      </p>
      <div className="border-b border-[var(--color-rule-strong)]">
        {shown.map((p) => (
          <WorkRow key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
