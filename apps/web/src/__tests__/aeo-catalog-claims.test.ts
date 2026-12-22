import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { describe, expect, it } from 'vitest';

/**
 * Claims the founder never approved (CLAUDE.md section 1: never invent proof, prices or
 * timelines). If one of these comes back into the comparisons or guides, this fails.
 */
const BANNED: readonly { readonly label: string; readonly pattern: RegExp }[] = [
  { label: 'fixed sprint length', pattern: /\b(2|two|14|fourteen)[- ](week|day)s?\b/i },
  { label: 'day-numbered promises', pattern: /\bday[- ]?\d+\b/i },
  { label: 'percentage claims', pattern: /\d+\s?%/ },
  { label: 'dollar figures', pattern: /\$\s?\d/ },
  { label: 'per-hour or per-month rates', pattern: /\/\s?(hr|hour|mo|month)\b/i },
  { label: 'latency numbers', pattern: /\d+\s?ms\b/i },
  { label: 'fixed-price promises', pattern: /fixed[- ]price/i },
  { label: 'hallucination guarantees', pattern: /zero[- ]hallucination|guarantee/i },
  { label: 'seniority claims', pattern: /\bprincipal\b|\bsenior\b|zero junior/i },
  { label: 'sales-team claims', pattern: /zero sales/i },
  { label: 'unbreakable claims', pattern: /structurally impossible|breach-proof/i },
];

/** Every prose string in an entry. Code snippets are left out: `$1` there is SQL. */
function proseOf(entry: object): string[] {
  const out: string[] = [];
  const walk = (value: unknown, key?: string): void => {
    if (key === 'codeSnippet' || key === 'slug' || key === 'updated') return;
    if (typeof value === 'string') out.push(value);
    else if (Array.isArray(value)) for (const v of value) walk(v);
    else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) walk(v, k);
    }
  };
  walk(entry);
  return out;
}

function findBanned(texts: readonly string[]): string[] {
  const hits: string[] = [];
  for (const text of texts) {
    for (const { label, pattern } of BANNED) {
      if (pattern.test(text)) hits.push(`${label}: "${text.slice(0, 90)}"`);
    }
  }
  return hits;
}

describe('Comparisons and technical guides make no unapproved claims', () => {
  it('comparisons contain no banned claims', () => {
    expect(findBanned(COMPARISON_LIST.flatMap(proseOf))).toEqual([]);
  });

  it('technical guides contain no banned claims', () => {
    expect(findBanned(PLAYBOOKS_LIST.flatMap(proseOf))).toEqual([]);
  });

  it('every comparison and guide shows a review date', () => {
    for (const entry of [...COMPARISON_LIST, ...PLAYBOOKS_LIST]) {
      expect(entry.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('keeps titles under 60 characters', () => {
    for (const entry of [...COMPARISON_LIST, ...PLAYBOOKS_LIST]) {
      expect(entry.shortTitle.length).toBeLessThanOrEqual(60);
    }
  });

  it('the test itself catches a banned claim', () => {
    expect(findBanned(['We ship in a fixed-price 2-week sprint with 100% coverage.'])).toHaveLength(
      3
    );
  });
});

describe('Compare and insights pages', () => {
  const pages = [
    'app/compare/page.tsx',
    'app/compare/[slug]/page.tsx',
    'app/insights/page.tsx',
    'app/insights/[slug]/page.tsx',
  ];

  for (const page of pages) {
    const source = readFileSync(join(__dirname, '..', page), 'utf8');

    it(`${page} opens the popup instead of linking to the old audit form`, () => {
      expect(source).not.toContain('/contact?intent=audit');
      expect(source).toContain('DiscussButton');
    });

    it(`${page} has no banned claims or old labels in its copy`, () => {
      expect(findBanned([source])).toEqual([]);
      expect(source).not.toMatch(/Systems Studio|Architecture Audit|sprint scope/i);
    });
  }
});
