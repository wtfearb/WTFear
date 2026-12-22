import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { OG_ALLOWLIST, isAllowedOgSlug, resolveOgCard } from '@/lib/og/og-registry';
import { SEED_PORTFOLIO_PROJECTS } from '@/lib/seed-data';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import { describe, expect, it } from 'vitest';

describe('OG Image Slug Allowlist Security', () => {
  it('falls back cleanly to home card for unknown or spoofed slugs', () => {
    const home = OG_ALLOWLIST.home;
    const spoofAttempts = [
      undefined,
      null,
      '',
      '   ',
      'SPOOF_TEXT',
      'Hacked! Send BTC Now',
      '../../etc/passwd',
      '__proto__',
      'constructor',
      'toString',
      'nonexistent-project',
    ];

    for (const candidate of spoofAttempts) {
      const resolved = resolveOgCard(candidate);
      expect(resolved).toEqual(home);
      expect(isAllowedOgSlug(candidate)).toBe(false);
    }
  });

  it('resolves all core studio pages cleanly', () => {
    const coreSlugs = [
      'home',
      'services',
      'work',
      'blueprints',
      'projects',
      'about',
      'contact',
      'audit',
      'insights',
      'playbooks',
      'compare',
    ];
    for (const slug of coreSlugs) {
      expect(isAllowedOgSlug(slug)).toBe(true);
      const card = resolveOgCard(slug);
      expect(card.slug).toBe(slug);
      expect(card.title.length).toBeGreaterThan(10);
    }
  });

  it('resolves all 10 flagship portfolio projects, blueprints, playbooks, and comparisons', () => {
    for (const project of SEED_PORTFOLIO_PROJECTS) {
      const card = resolveOgCard(project.slug);
      expect(card.slug).toBe(project.slug);
      expect(card.title).toBe(project.title);
    }

    for (const bp of BLUEPRINT_CATALOG) {
      const card = resolveOgCard(bp.id);
      expect(card.slug).toBe(bp.id);
      expect(card.title).toBe(bp.title);
    }

    for (const pb of PLAYBOOKS_LIST) {
      const card = resolveOgCard(pb.slug);
      expect(card.slug).toBe(pb.slug);
      expect(card.title).toBe(pb.title);
    }

    for (const comp of COMPARISON_LIST) {
      const card = resolveOgCard(comp.slug);
      expect(card.slug).toBe(comp.slug);
      expect(card.title).toBe(comp.title);
    }
  });

  it('normalizes whitespace and casing without breaking allowlist lookup', () => {
    const polaris = resolveOgCard('  POLARIS-ERP  ');
    expect(polaris.slug).toBe('polaris-erp');
    expect(polaris.title).toContain('PolarisERP');
  });
});
