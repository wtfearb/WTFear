/**
 * @file Strict Server-Side Allowlist for Dynamic OpenGraph Cards (/api/og)
 * @description Prevents parameter-spoofing on /api/og by accepting ONLY verified route,
 * blueprint, project, playbook, and comparison slugs mapped strictly on the server.
 */

import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { LOOKS, type LookId } from '@/lib/content/looks';
import { OWNERSHIP_LABEL } from '@/lib/content/ownership';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { STORY_PROJECTS } from '@/lib/content/work';
import { SEED_PORTFOLIO_PROJECTS } from '@/lib/seed-data';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';

export interface OgCardSpec {
  readonly slug: string;
  readonly title: string;
  readonly badge: string;
  readonly duration: string;
  /** A project's product photo and colours. */
  readonly photo?: string;
  readonly look?: LookId;
}

/** Where a page's share image lives. All of them are drawn during the build (app/og). */
export const shareImage = (slug: string): string => `/og/${slug}.jpg`;

const CORE_OG_CARDS: readonly OgCardSpec[] = [
  {
    slug: 'home',
    title: 'Make your what if work',
    badge: 'What The Fear Brains',
    duration: 'Based in Hyderabad, partnering with businesses everywhere',
  },
  {
    slug: 'process',
    title: 'From questions to solutions',
    badge: 'How we work',
    duration: 'Free first call, fixed scope, weekly progress',
  },
  {
    slug: 'services',
    title: 'Look into your what if',
    badge: 'Solutions',
    duration: 'From questions to solutions, including maintenance',
  },
  {
    slug: 'work',
    title: 'Work that moves business',
    badge: 'Client work and our products',
    duration: 'Each project labelled, with languages and links',
  },
  {
    slug: 'blueprints',
    title: 'Engineering blueprints',
    badge: 'Blueprints',
    duration: 'The engineering depth behind our work',
  },
  {
    slug: 'projects',
    title: 'Work that moves business',
    badge: 'Client work and our products',
    duration: 'Each project labelled, with languages and links',
  },
  {
    slug: 'about',
    title: 'The fear behind every what if',
    badge: 'About',
    duration: 'What The Fear Brains',
  },
  {
    slug: 'contact',
    title: 'Discuss your what if',
    badge: 'Contact',
    duration: 'WhatsApp · Email · 30-minute call',
  },
  {
    slug: 'audit',
    title: 'Discuss your what if',
    badge: 'Contact',
    duration: 'WhatsApp · Email · 30-minute call',
  },
  {
    slug: 'insights',
    title: 'Guides for buyers and builders',
    badge: 'Insights',
    duration: 'Plain answers to the questions buyers ask',
  },
  {
    slug: 'playbooks',
    title: 'Guides for buyers and builders',
    badge: 'Insights',
    duration: 'Plain answers to the questions buyers ask',
  },
  {
    slug: 'compare',
    title: 'Your options, side by side',
    badge: 'Comparisons',
    duration: 'Trade-offs in plain words',
  },
  ...(['Privacy Policy', 'Terms', 'Cookie Policy'] as const).map((title) => ({
    slug: title.split(' ')[0].toLowerCase().replace('cookie', 'cookies'),
    title,
    badge: 'The small print',
    duration: 'In plain words',
  })),
];

function buildOgAllowlist(): Readonly<Record<string, OgCardSpec>> {
  const entries: Record<string, OgCardSpec> = {};

  for (const card of CORE_OG_CARDS) {
    entries[card.slug] = card;
  }

  for (const s of SERVICE_PAGES) {
    entries[s.slug] = {
      slug: s.slug,
      title: s.h1,
      badge: 'Solutions',
      duration: 'Free 30-minute first call',
    };
  }

  for (const p of STORY_PROJECTS) {
    entries[p.slug] = {
      slug: p.slug,
      title: p.name,
      badge: [OWNERSHIP_LABEL[p.ownership], p.status].filter(Boolean).join(' · '),
      duration: p.headline,
      photo: p.look ? LOOKS[p.look].photo : undefined,
      look: p.look,
    };
  }

  for (const project of SEED_PORTFOLIO_PROJECTS) {
    entries[project.slug] = {
      slug: project.slug,
      title: project.title,
      badge: OWNERSHIP_LABEL.own,
      duration: 'Built in-house by WTFearB',
    };
  }

  for (const bp of BLUEPRINT_CATALOG) {
    entries[bp.id] = {
      slug: bp.id,
      title: bp.title,
      badge: 'Blueprint',
      duration: 'How we design the systems we build',
    };
  }

  for (const pb of PLAYBOOKS_LIST) {
    entries[pb.slug] = {
      slug: pb.slug,
      title: pb.title,
      badge: 'Guide',
      duration: 'A plain guide from WTFearB',
    };
  }

  for (const comp of COMPARISON_LIST) {
    entries[comp.slug] = {
      slug: comp.slug,
      title: comp.title,
      badge: 'Comparison',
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
