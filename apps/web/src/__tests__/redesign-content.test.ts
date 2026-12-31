import { DISCUSS_DOMAINS, buildWhatsAppMessage } from '@/lib/content/discuss';
import { STORY_PROJECTS, WORK_PROJECTS } from '@/lib/content/work';
import { describe, expect, it } from 'vitest';

describe('Work content rules (CLAUDE.md section 1)', () => {
  it('labels every project and lists languages', () => {
    for (const p of WORK_PROJECTS) {
      expect(['client', 'own', 'open']).toContain(p.ownership);
      expect(p.languages.length).toBeGreaterThan(0);
    }
  });

  it('only marks confirmed client work as client work', () => {
    const client = WORK_PROJECTS.filter((p) => p.ownership === 'client').map((p) => p.slug);
    expect(client).toEqual(['crm-funnel', 'foodleads', 'bangaru-vakili']);
  });

  it('lists client work before our own products', () => {
    const firstOwn = WORK_PROJECTS.findIndex((p) => p.ownership === 'own');
    const lastClient = WORK_PROJECTS.map((p) => p.ownership).lastIndexOf('client');
    expect(lastClient).toBeLessThan(firstOwn);
  });

  it('keeps the INSTAAUTO client anonymous: only our own product site is linked', () => {
    const insta = STORY_PROJECTS.find((p) => p.slug === 'instaauto');
    expect(insta).toBeDefined();
    expect(insta?.links.live).toBe('https://instaauto.wtfearb.com');
    expect(insta?.links.repo).toBeUndefined();
  });
});

describe('Discuss your what if popup', () => {
  it('offers the ten domains from the requirements', () => {
    expect(DISCUSS_DOMAINS).toHaveLength(10);
  });

  it('builds a WhatsApp message with the chosen domains, email and sentence', () => {
    const text = buildWhatsAppMessage(
      ['ai-agents', 'support'],
      'me@example.com',
      ' Keep my app running '
    );
    expect(text).toContain('About: AI agents and chatbots, Technical support and maintenance');
    expect(text).toContain('Reply to: me@example.com');
    expect(text).toContain('In a sentence: Keep my app running');
  });

  it('leaves the sentence out when it is empty', () => {
    expect(buildWhatsAppMessage(['website'], 'me@example.com', '   ')).not.toContain(
      'In a sentence'
    );
  });
});
