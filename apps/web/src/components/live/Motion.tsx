'use client';

import { usePathname } from 'next/navigation';
import type React from 'react';
import { useEffect } from 'react';

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const all = <T extends HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll<T>(s));

/**
 * Project animations. The page starts with a still picture; the moving one is fetched when it is
 * about to be seen, after everything else has loaded, and never for visitors who save data.
 */
function loops(quiet: boolean): () => void {
  const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  const pics = all<HTMLImageElement>('img[data-loop]');
  if (quiet || saver || !pics.length) return () => {};
  const phone = matchMedia('(max-width: 760px)').matches;
  let off = false;
  const eye = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLImageElement;
        eye.unobserve(el);
        const next = new Image();
        next.fetchPriority = 'low';
        next.src = (phone ? el.dataset.loopPhone : el.dataset.loop) ?? '';
        next
          .decode()
          .then(() => {
            if (off) return;
            el.removeAttribute('srcset');
            el.src = next.src;
          })
          .catch(() => {});
      }
    },
    { rootMargin: '300px 0px' }
  );
  const start = () => {
    for (const el of pics) eye.observe(el);
  };
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
  return () => {
    off = true;
    removeEventListener('load', start);
    eye.disconnect();
  };
}

/** Wheel scrolling with a little weight, for a mouse only. Keys, touch and dialogs are untouched. */
function weight(): () => void {
  let to = scrollY;
  let at = scrollY;
  let raf = 0;
  const go = () => {
    at += (to - at) * 0.13;
    if (Math.abs(to - at) < 0.6) {
      at = to;
      raf = 0;
    } else raf = requestAnimationFrame(go);
    scrollTo({ top: at, behavior: 'instant' });
  };
  const wheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))
      return;
    // Small, fine-grained steps come from a trackpad, which already glides by itself.
    if (e.deltaMode === 0 && Math.abs(e.deltaY) < 50 && !raf) return;
    if (document.querySelector('dialog[open]')) return;
    for (let n = e.target as HTMLElement | null; n && n !== document.body; n = n.parentElement)
      if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY))
        return;
    e.preventDefault();
    if (!raf) at = to = scrollY;
    const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
    to = clamp(to + e.deltaY * unit, 0, document.documentElement.scrollHeight - innerHeight);
    if (!raf) raf = requestAnimationFrame(go);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  addEventListener('wheel', wheel, { passive: false });
  addEventListener('keydown', stop);
  addEventListener('pointerdown', stop);
  return () => {
    stop();
    removeEventListener('wheel', wheel);
    removeEventListener('keydown', stop);
    removeEventListener('pointerdown', stop);
  };
}

function cursor(): () => void {
  const dot = document.querySelector<HTMLElement>('.lv-cursor');
  if (!dot) return () => {};
  let x = -100;
  let y = -100;
  let cx = x;
  let cy = y;
  let raf = 0;
  const go = () => {
    cx += (x - cx) * 0.35;
    cy += (y - cy) * 0.35;
    dot.style.transform = `translate(${cx}px, ${cy}px)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(go) : 0;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (x < 0) {
      cx = e.clientX;
      cy = e.clientY;
      document.documentElement.classList.add('lv-pointer');
    }
    x = e.clientX;
    y = e.clientY;
    const t = e.target as Element;
    dot.toggleAttribute('data-big', !!t.closest?.('a,button,summary,label'));
    dot.toggleAttribute('data-off', !!t.closest?.('input,textarea,select,dialog'));
    if (!raf) raf = requestAnimationFrame(go);
  };
  addEventListener('pointermove', move, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', move);
    document.documentElement.classList.remove('lv-pointer');
  };
}

function count(el: HTMLElement): void {
  const end = Number(el.dataset.count);
  el.style.minWidth = `${el.offsetWidth}px`;
  const t0 = performance.now();
  const step = (t: number) => {
    const p = clamp((t - t0) / 1500);
    el.textContent = Math.round(end * (1 - (1 - p) ** 4)).toLocaleString('en-IN');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Everything that follows the scroll, read once per frame from data attributes. With reduced
 * motion only the bar, the dock and the progress line are kept up to date.
 */
function follow(quiet: boolean): () => void {
  const moving = (s: string) => (quiet ? [] : all(s));
  const root = document.documentElement;
  const bar = document.querySelector<HTMLElement>('.lv-progress');
  const head = document.querySelector<HTMLElement>('.nav-float');
  const dock = document.querySelector<HTMLElement>('.lv-dock');
  const drift = moving('[data-drift]');
  const cards = moving('[data-stack] [data-card]');
  const lit = moving('[data-lit]').map((el) => [el, all('span', el)] as const);
  const side = moving('[data-side]')[0];
  const track = side?.querySelector<HTMLElement>('[data-track]');
  const meter = side?.querySelector<HTMLElement>('[data-meter]');
  const bands = moving('[data-band]');
  const wide = matchMedia('(min-width: 901px) and (min-height: 621px)');
  const pos = bands.map(() => 0);
  let last = scrollY;
  let speed = 0;
  let raf = 0;
  let shown = false;
  let dirty = true;
  let was = 0;

  const size = () => {
    if (side && track)
      side.style.height = wide.matches
        ? `${Math.max(0, track.scrollWidth - side.clientWidth) + innerHeight}px`
        : '';
    dirty = true;
    wake();
  };
  const frame = (t: number) => {
    const y = scrollY;
    const h = innerHeight;
    const dt = Math.min(50, t - was || 16);
    was = t;
    speed += (y - last - speed) * 0.12;
    if (y !== last || dirty) {
      dirty = false;
      if (bar) bar.style.transform = `scaleX(${clamp(y / (root.scrollHeight - h || 1))})`;
      if (head && !document.querySelector('dialog[open]')) {
        head.toggleAttribute('data-solid', y > 40);
        if (Math.abs(y - last) > 2) head.toggleAttribute('data-hide', y > last && y > 260);
      }
      dock?.toggleAttribute('data-wait', y < 40);
      dock?.toggleAttribute('data-off', y + h * 1.4 > root.scrollHeight);
      for (const el of drift) {
        const p = wide.matches ? clamp(y / (h * 1.05)) : 0;
        el.style.transform = p ? `translateX(${p * Number(el.dataset.drift)}vw)` : '';
      }
      if (cards.length) {
        const tops = cards.map((c) => (c.parentElement as HTMLElement).getBoundingClientRect().top);
        cards.forEach((c, i) => {
          let s = 1;
          if (wide.matches)
            for (let j = i + 1; j < cards.length; j++)
              s -= 0.05 * clamp(1 - ((tops[j] ?? h) - 84 - 22 * j) / (h * 0.75));
          c.style.transform = s < 1 ? `scale(${s})` : '';
        });
      }
      for (const [el, words] of lit) {
        const r = el.getBoundingClientRect();
        const p = clamp((h * 0.88 - r.top) / (r.height + h * 0.3)) * (words.length + 4);
        const near = r.top < h * 1.3;
        words.forEach((w, i) => {
          w.style.opacity = near ? String(0.16 + 0.84 * clamp((p - i) / 3)) : '';
        });
      }
      if (side && track && wide.matches) {
        const room = side.offsetHeight - h;
        const p = clamp(-side.getBoundingClientRect().top / (room || 1));
        track.style.transform = `translateX(${-p * room}px)`;
        if (meter) meter.style.transform = `scaleX(${p})`;
      } else if (track) track.style.transform = '';
      last = y;
    }
    if (shown)
      bands.forEach((b, i) => {
        const half = b.scrollWidth / 2;
        const dir = i % 2 ? 1 : -1;
        let x = (pos[i] ?? 0) + dir * dt * (0.07 + Math.min(1.1, Math.abs(speed) * 0.02));
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        pos[i] = x;
        b.style.transform = `translateX(${x}px)`;
      });
    raf = shown || Math.abs(speed) > 0.3 ? requestAnimationFrame(frame) : 0;
  };
  function wake() {
    if (!raf) raf = requestAnimationFrame(frame);
  }
  const eye = new IntersectionObserver((es) => {
    shown = es.some((e) => e.isIntersecting);
    if (shown) wake();
  });
  if (bands[0]) eye.observe(bands[0].parentElement as Element);
  const ro = new ResizeObserver(size);
  ro.observe(document.body);
  size();
  addEventListener('scroll', wake, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    eye.disconnect();
    ro.disconnect();
    removeEventListener('scroll', wake);
  };
}

/** One script for every moving part. Without it, or with reduced motion, the page is simply still. */
export function Motion(): React.ReactElement {
  const path = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('lv-on');
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: every page brings new elements
  useEffect(() => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const eye = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.in = '';
          if (el.dataset.count && !quiet) count(el);
          eye.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    for (const el of all('[data-rise],[data-count],.lv-lines')) eye.observe(el);
    const head = document.querySelector('.nav-float');
    head?.removeAttribute('data-hide');
    const mouse = !quiet && matchMedia('(hover: hover) and (pointer: fine)').matches;
    const ends = [follow(quiet), loops(quiet), ...(mouse ? [weight(), cursor()] : [])];
    return () => {
      eye.disconnect();
      for (const end of ends) end();
    };
  }, [path]);

  return (
    <>
      <div className="lv-progress" aria-hidden="true" />
      <div className="lv-noise" aria-hidden="true" />
      <div className="lv-cursor" aria-hidden="true">
        <i />
      </div>
    </>
  );
}
