/**
 * @file Strict Server-Side Allowlist for Dynamic OpenGraph Cards (/api/og)
 * @description Prevents parameter-spoofing on /api/og by accepting ONLY verified route,
 * blueprint, project, playbook, and comparison slugs mapped strictly on the server.
 */

import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { SEED_PORTFOLIO_PROJECTS } from '@/lib/seed-data';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';

export interface OgCardSpec {
  readonly slug: string;
  readonly title: string;
  readonly badge: string;
  readonly duration: string;
}

const CORE_OG_CARDS: readonly OgCardSpec[] = [
  {
    slug: 'home',
    title: 'Make ‘What If’ Work.',
    badge: 'WTFEARB · WHAT THE FEAR BRAINS',
    duration: 'Based in Hyderabad, partnering with businesses everywhere',
  },
  {
    slug: 'process',
    title: 'From questions to solutions',
    badge: 'PROCESS',
    duration: 'A free 30-minute call, a fixed scope, weekly progress, support after launch',
  },
  {
    slug: 'services',
    title: 'Look into your what if: build, automate, grow visibility, support',
    badge: 'SERVICES',
    duration: 'From questions to solutions, including maintenance',
  },
  {
    slug: 'work',
    title: 'Work that speaks through execution',
    badge: 'CLIENT WORK AND OUR PRODUCTS',
    duration: 'Each project labelled, with languages and links',
  },
  {
    slug: 'blueprints',
    title: 'Engineering Blueprints: principles and reference architectures',
    badge: 'ENGINEERING BLUEPRINTS',
    duration: 'The engineering depth behind our work',
  },
  {
    slug: 'projects',
    title: 'Work that speaks through execution',
    badge: 'CLIENT WORK AND OUR PRODUCTS',
    duration: 'Each project labelled, with languages and links',
  },
  {
    slug: 'about',
    title: 'Why WTFearB exists: the fear behind every what if',
    badge: 'ABOUT',
    duration: 'What The Fear Brains',
  },
  {
    slug: 'contact',
    title: 'Discuss your what if',
    badge: 'CONTACT',
    duration: 'WhatsApp · Email · 30-minute call',
  },
  {
    slug: 'audit',
    title: 'Discuss your what if',
    badge: 'CONTACT',
    duration: 'WhatsApp · Email · 30-minute call',
  },
  {
    slug: 'insights',
    title: 'Insights: buyer guides and technical playbooks',
    badge: 'INSIGHTS',
    duration: 'Plain answers to the questions buyers ask',
  },
  {
    slug: 'playbooks',
    title: 'Insights: buyer guides and technical playbooks',
    badge: 'INSIGHTS',
    duration: 'Plain answers to the questions buyers ask',
  },
  {
    slug: 'compare',
    title: 'Comparisons: your options, side by side',
    badge: 'COMPARISONS',
    duration: 'Trade-offs in plain words',
  },
];

function buildOgAllowlist(): Readonly<Record<string, OgCardSpec>> {
  const entries: Record<string, OgCardSpec> = {};

  for (const card of CORE_OG_CARDS) {
    entries[card.slug] = card;
  }

  for (const project of SEED_PORTFOLIO_PROJECTS) {
    entries[project.slug] = {
      slug: project.slug,
      title: project.title,
      badge: `PLATFORM ${String(project.indexNumber).padStart(2, '0')} · ${project.category.toUpperCase()}`,
      duration: 'Built in-house by WTFearB',
    };
  }

  for (const bp of BLUEPRINT_CATALOG) {
    entries[bp.id] = {
      slug: bp.id,
      title: bp.title,
      badge: `BLUEPRINT · ${bp.badge}`,
      duration: 'How we design the systems we build',
    };
  }

  for (const pb of PLAYBOOKS_LIST) {
    entries[pb.slug] = {
      slug: pb.slug,
      title: pb.title,
      badge: 'TECHNICAL GUIDE',
      duration: 'A plain guide from WTFearB',
    };
  }

  for (const comp of COMPARISON_LIST) {
    entries[comp.slug] = {
      slug: comp.slug,
      title: comp.title,
      badge: 'COMPARISON',
      duration: 'Trade-offs in plain words',
    };
  }

  return entries;
}

export const OG_ALLOWLIST: Readonly<Record<string, OgCardSpec>> = buildOgAllowlist();

const DEFAULT_OG_CARD: OgCardSpec = OG_ALLOWLIST.home;

export function isAllowedOgSlug(slug?: string | null): boolean {
  if (typeof slug !== 'string') return false;
  const normalized = slug.trim().toLowerCase();
  return normalized.length > 0 && Object.hasOwn(OG_ALLOWLIST, normalized);
}

export function resolveOgCard(slug?: string | null): OgCardSpec {
  if (typeof slug !== 'string') return DEFAULT_OG_CARD;
  const normalized = slug.trim().toLowerCase();
  if (!normalized || !Object.hasOwn(OG_ALLOWLIST, normalized)) {
    return DEFAULT_OG_CARD;
  }
  return OG_ALLOWLIST[normalized];
}
