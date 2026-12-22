import { PRIVACY_SECTIONS } from '@/lib/content/legal';
import { VISIT_RETENTION_DAYS, visitRetentionCutoff } from '@/lib/db';
import { describe, expect, it } from 'vitest';

describe('visit record retention', () => {
  it('keeps visit records for 10 days', () => {
    expect(VISIT_RETENTION_DAYS).toBe(10);
    const now = new Date('2026-12-22T12:00:00Z');
    expect(visitRetentionCutoff(now).toISOString()).toBe('2026-12-12T12:00:00.000Z');
  });

  it('says the same in the Privacy Policy', () => {
    const text = PRIVACY_SECTIONS.flatMap((s) => s.paragraphs).join(' ');
    expect(text).toContain(`deleted automatically after ${VISIT_RETENTION_DAYS} days`);
    expect(text).not.toContain('to confirm');
  });
});
