/**
 * @file Strict Server-Side Allowlist for Dynamic OpenGraph Cards (/api/og)
 * @description Prevents parameter-spoofing on /api/og by accepting ONLY verified route,
 * blueprint, project, playbook, and comparison slugs mapped strictly on the server.
 */

import { SEED_PORTFOLIO_PROJECTS } from '@/lib/seed-data';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';

export interface OgCardSpec {
  readonly slug: string;
  readonly title: string;
  readonly badge: string;
  readonly duration: string;
}

const CORE_OG_CARDS: readonly OgCardSpec[] = [
  {
    slug: 'home',
    title: 'Ship Governed AI Agents & Production Software in Weekly Sprints',
    badge: 'PRODUCT & AI ENGINEERING STUDIO',
    duration: '2-Week Rapid Sprints · 100% IP Ownership',
  },
  {
    slug: 'services',
    title: 'Custom AI Workflow Automation, Agentic AI & SaaS Engineering',
    badge: 'SERVICES & CAPABILITIES',
    duration: 'Milestone-Scoped · 100% Client IP',
  },
  {
    slug: 'blueprints',
    title: 'Observable Reference Architectures & Engineering Blueprints',
    badge: 'ENGINEERING BLUEPRINTS',
    duration: 'Schema, Eval & Replay Gates',
  },
  {
    slug: 'projects',
    title: '10 Flagship AI, ERP, Voice & SaaS Engineering Platforms',
    badge: 'SYSTEMS PORTFOLIO',
    duration: 'Reference Architectures & Live Platforms',
  },
  {
    slug: 'about',
    title: 'Principal-Led Product & AI Engineering Studio',
    badge: 'STUDIO & METHODOLOGY',
    duration: 'Make "What If" Work',
  },
  {
    slug: 'contact',
    title: 'Engage WTFearB Principal Systems Engineers',
    badge: 'DIRECT TECHNICAL SCOPING',
    duration: 'hello@wtfearb.tech · Direct Response',
  },
  {
    slug: 'audit',
    title: 'Architecture Review & Technical Bottleneck Diagnosis',
    badge: 'ARCHITECTURE AUDIT',
    duration: 'Deterministic Scoping · Senior Pod',
  },
  {
    slug: 'playbooks',
    title: 'Principal Engineering Playbooks & Technical Guides',
    badge: 'ENGINEERING PLAYBOOKS',
    duration: 'RAG Governance, RLS & Modernization',
  },
  {
    slug: 'compare',
    title: 'Architectural Tradeoffs & Engagement Comparisons',
    badge: 'COMPARISON MATRICES',
    duration: 'WTFearB Pods vs Legacy Options',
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
      duration: project.stackTags.slice(0, 3).join(' · '),
    };
  }

  for (const bp of BLUEPRINT_CATALOG) {
    entries[bp.id] = {
      slug: bp.id,
      title: bp.title,
      badge: `BLUEPRINT · ${bp.badge}`,
      duration: bp.durationLabel,
    };
  }

  for (const pb of PLAYBOOKS_LIST) {
    entries[pb.slug] = {
      slug: pb.slug,
      title: pb.title,
      badge: 'ENGINEERING PLAYBOOK',
      duration: pb.targetLatency,
    };
  }

  for (const comp of COMPARISON_LIST) {
    entries[comp.slug] = {
      slug: comp.slug,
      title: comp.title,
      badge: 'ARCHITECTURAL COMPARISON',
      duration: comp.comparisonTarget,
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
