/**
 * Script budget for our own code (falcon, 2026-12-25): at most 35 KB gzipped per public page.
 *
 * "Our own code" is every JS chunk a page needs (its layouts and its page) minus the
 * React and Next.js runtime that every App Router site loads (`rootMainFiles`).
 * Vercel Analytics and Speed Insights are injected by Vercel at runtime and are not counted.
 *
 * Run after `next build`: node scripts/check-script-budget.mjs [path/to/.next]
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const BUDGET_BYTES = 35 * 1024;
const NEXT_DIR = process.argv[2] ?? join(import.meta.dirname, '..', '.next');

const build = JSON.parse(readFileSync(join(NEXT_DIR, 'build-manifest.json'), 'utf8'));
const app = JSON.parse(readFileSync(join(NEXT_DIR, 'app-build-manifest.json'), 'utf8'));
const runtime = new Set(build.rootMainFiles ?? []);

const isPublicPage = (route) =>
  route.endsWith('/page') && !route.startsWith('/admin') && !route.startsWith('/about/admin');

/** Layouts that wrap a route, outermost first: /layout, /work/layout, ... */
const layoutsFor = (route) => {
  const parts = route
    .replace(/\/page$/, '')
    .split('/')
    .filter(Boolean);
  const chain = ['/layout'];
  for (let i = 1; i <= parts.length; i += 1) chain.push(`/${parts.slice(0, i).join('/')}/layout`);
  return chain.filter((key) => app.pages[key]);
};

const sizeCache = new Map();
const gzipSize = (file) => {
  if (!sizeCache.has(file)) {
    sizeCache.set(file, gzipSync(readFileSync(join(NEXT_DIR, file))).length);
  }
  return sizeCache.get(file);
};

const rows = Object.keys(app.pages)
  .filter(isPublicPage)
  .map((route) => {
    const files = new Set(
      [...layoutsFor(route), route]
        .flatMap((key) => app.pages[key])
        .filter((file) => file.endsWith('.js') && !runtime.has(file))
    );
    const bytes = [...files].reduce((sum, file) => sum + gzipSize(file), 0);
    return { route: route.replace(/\/page$/, '') || '/', bytes };
  })
  .sort((a, b) => b.bytes - a.bytes);

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;
for (const { route, bytes } of rows) {
  const mark = bytes > BUDGET_BYTES ? 'OVER' : 'ok';
  console.log(`${mark.padEnd(4)}  ${kb(bytes).padStart(8)}  ${route}`);
}

const over = rows.filter((row) => row.bytes > BUDGET_BYTES);
if (over.length > 0) {
  console.error(
    `\n${over.length} page(s) ship more than ${kb(BUDGET_BYTES)} of our own script (gzipped).`
  );
  process.exit(1);
}
console.log(`\nAll ${rows.length} public pages are within ${kb(BUDGET_BYTES)} of our own script.`);
