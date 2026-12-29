import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOOKS, type LookId, loopOf, phoneLoopOf } from '@/lib/content/looks';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '../..');
const read = (f: string) => readFileSync(join(root, 'src', f), 'utf8');

describe('nothing stands between the visitor and the page (falcon, 2026-12-29)', () => {
  it('waits for the headline fonts 0.4 s at most', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain('<script>{FONTS}</script>');
    expect(layout).toContain("c.add('lv-wait');setTimeout(d,400)");
    expect(layout).toContain('.then(d,d)');
  });

  it('has no loading screen', () => {
    expect(read('app/layout.tsx')).not.toMatch(/lv-pre|OPENING|Loading|lv-seen/);
    expect(read('app/live.css')).not.toMatch(/lv-pre|lv-ready|\.lv-seen/);
    expect(existsSync(join(root, 'src/lib/opening.ts'))).toBe(false);
  });

  it('still moves the headline in, without waiting for the page script', () => {
    expect(read('app/live.css')).toMatch(/\.lv-js \.lv-letters > span \{\s*animation: lv-letter/);
  });

  it('does not count up fixed facts such as 30 min and 100%', () => {
    expect(read('app/page.tsx')).toContain('data-count={c.suffix ? undefined : c.value}');
  });

  it('still shows everything if the page script never arrives', () => {
    expect(read('app/layout.tsx')).toContain("c.contains('lv-on')||c.remove('lv-js')");
    expect(read('components/live/Motion.tsx')).toContain("classList.add('lv-on')");
  });
});

describe('animations load late, and lighter on phones', () => {
  it('the page starts with the still picture', () => {
    const loop = read('components/live/Loop.tsx');
    expect(loop).toMatch(/src=\{stillOf\(id\)\}/);
    expect(loop).not.toMatch(/\ssrc=\{loopOf\(id\)\}/);
    expect(loop).toContain('data-loop=');
  });

  it('every animation has a phone size that weighs less', () => {
    for (const id of Object.keys(LOOKS) as LookId[]) {
      const small = join(root, 'public', phoneLoopOf(id));
      expect(existsSync(small), small).toBe(true);
      expect(statSync(small).size).toBeLessThan(statSync(join(root, 'public', loopOf(id))).size);
    }
  });
});
