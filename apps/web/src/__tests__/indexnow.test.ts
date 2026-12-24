import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { INDEXNOW_KEY } from '../lib/site-config';

const root = path.resolve(__dirname, '../..');

describe('IndexNow and AI crawlers', () => {
  it('serves the IndexNow key file at the site root', () => {
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/);
    const file = path.join(root, 'public', `${INDEXNOW_KEY}.txt`);
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, 'utf8').trim()).toBe(INDEXNOW_KEY);
  });

  it('has a script that sends every sitemap URL to IndexNow', () => {
    const script = readFileSync(path.join(root, 'scripts', 'indexnow.mjs'), 'utf8');
    expect(script).toContain('https://api.indexnow.org/indexnow');
    expect(script).toContain('sitemap.xml');
    expect(script).toContain('keyLocation');
    const pkg = readFileSync(path.join(root, 'package.json'), 'utf8');
    expect(pkg).toContain('"indexnow": "node scripts/indexnow.mjs"');
  });

  it('lets the AI search and answer crawlers in', () => {
    const robots = readFileSync(path.join(root, 'src', 'app', 'robots.txt', 'route.ts'), 'utf8');
    for (const bot of [
      'bingbot',
      'Perplexity-User',
      'Claude-SearchBot',
      'Claude-User',
      'Applebot',
      'DuckAssistBot',
      'Amazonbot',
    ]) {
      expect(robots).toContain(`'${bot}'`);
    }
    expect(robots).toContain('search=yes, ai-input=yes');
  });
});
