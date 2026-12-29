import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SHOWCASE } from '@/lib/content/live';
import { LOOKS, type LookId, loopOf, phoneLoopOf } from '@/lib/content/looks';
import { PHOTOS } from '@/lib/content/photos';
import pictureLoader from '@/lib/picture-loader';
import { WIDTHS, sources, version } from '@/lib/pictures';
import { describe, expect, it } from 'vitest';
import { nextConfig } from '../../next.config';

const root = join(__dirname, '../..');
const read = (f: string) => readFileSync(join(root, f), 'utf8');
const kb = (f: string) => statSync(join(root, 'public', f)).size / 1024;

describe('pictures are ready before anyone asks (falcon, 2026-12-29)', () => {
  it('every size is a ready-made file, never resized while the visitor waits', () => {
    expect(pictureLoader({ src: '/work/photos/instaauto.webp', width: 640 })).toMatch(
      /^\/pics\/work\/photos\/instaauto\.webp\/640\.webp\?v=/
    );
    expect(nextConfig.images?.loader).toBe('custom');
    expect([
      ...(nextConfig.images?.imageSizes ?? []),
      ...(nextConfig.images?.deviceSizes ?? []),
    ]).toEqual([...WIDTHS]);
  });

  it('covers every picture the site shows', () => {
    const list = sources(root);
    for (const p of Object.values(PHOTOS)) expect(list).toContain(p?.src);
    expect(list).toContain('/work/bangaru-vakili/menu-mobile.png');
    expect(list.some((s) => s.includes('/motion/') && !s.includes('-still'))).toBe(false);
  });

  it('has a new address when a picture changes, so browsers can keep it for a year', async () => {
    expect(version(root)).toMatch(/^[0-9a-f]{10}$/);
    const rules = (await nextConfig.headers?.()) ?? [];
    for (const s of ['/pics/:path*', '/work/motion/:path*']) {
      const h = rules.find((r) => r.source === s)?.headers ?? [];
      expect(h.find((x) => x.key === 'Cache-Control')?.value, s).toBe(
        'public, max-age=31536000, immutable'
      );
    }
    expect(read('src/components/live/Loop.tsx')).toContain('PICS_V');
    expect(read('../../turbo.json')).toContain('public/pics/**');
  });

  it('does not send pictures through the login check', () => {
    expect(read('src/middleware.ts')).toMatch(/matcher[\s\S]*pics\//);
  });
});

describe('nothing pushes in front of the pictures', () => {
  it('moving pictures stay light: 90 KB each and 270 KB together on a phone', () => {
    const ids = Object.keys(LOOKS) as LookId[];
    for (const id of ids) {
      expect(kb(phoneLoopOf(id)), id).toBeLessThan(90);
      expect(kb(loopOf(id)), id).toBeLessThan(115);
    }
    // Home and Work play the client loops together; a story plays only its own.
    const together = SHOWCASE.map((c) => c.look);
    expect(together.reduce((n, id) => n + kb(phoneLoopOf(id)), 0)).toBeLessThan(270);
    expect(
      readdirSync(join(root, 'public/work/motion')).filter(
        (f) => /webp$/.test(f) && !/still/.test(f)
      )
    ).toEqual([]);
  });

  it('still pictures go ahead of moving ones, and phones get a size that fits', () => {
    expect(read('src/components/live/Motion.tsx')).toContain("next.fetchPriority = 'low'");
    expect(read('src/components/site/WorkRow.tsx')).toContain('(max-width: 900px) 66vw');
  });

  it('other pages are fetched when a link is touched, not all at once', () => {
    const files = readdirSync(join(root, 'src'), { recursive: true, encoding: 'utf8' })
      .filter((f) => f.endsWith('.tsx'))
      .filter((f) => read(`src/${f}`).includes("from 'next/link'"));
    expect(files.map((f) => f.replaceAll('\\', '/'))).toEqual(['components/site/Link.tsx']);
    expect(read('src/components/site/Link.tsx')).toMatch(/onPointerEnter/);
  });

  it('a waiting picture shows its own colour, not a black box', () => {
    for (const [slug, p] of Object.entries(PHOTOS)) expect(p?.tone, slug).toMatch(/^#[0-9a-f]{6}$/);
    expect(existsSync(join(root, 'src/lib/picture-loader.ts'))).toBe(true);
  });
});
