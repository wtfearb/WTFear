// Tells IndexNow (Bing, Yandex, Seznam, Naver and others) about every page in
// the live sitemap, so changes are picked up in minutes instead of weeks.
// Run after a deploy: pnpm --filter web indexnow
// The key is public by design (served at /<key>.txt); see INDEXNOW_KEY.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE = process.env.INDEXNOW_SITE ?? 'https://www.wtfearb.tech';
const configPath = fileURLToPath(new URL('../src/lib/site-config.ts', import.meta.url));
const key = readFileSync(configPath, 'utf8').match(/INDEXNOW_KEY = '([a-f0-9]{32})'/)?.[1];
if (!key) throw new Error('INDEXNOW_KEY not found in site-config.ts');

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('No URLs found in the live sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key,
    keyLocation: `${SITE}/${key}.txt`,
    urlList,
  }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, response ${res.status} ${res.statusText}`);
if (res.status >= 400) process.exit(1);
