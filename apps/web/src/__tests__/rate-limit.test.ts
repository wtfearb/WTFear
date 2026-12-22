import { describe, it, expect, afterEach, vi } from 'vitest';
import {
  checkRateLimit,
  rateLimitExceededResponse,
} from '@/lib/security/rate-limit';

describe('sliding-window rate limiter', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('permits requests up to the configured limit and blocks with positive retryAfterSec once exceeded', () => {
    const key = `test-rl-limit-${crypto.randomUUID()}`;
    const limit = 3;
    const windowMs = 60_000;

    expect(checkRateLimit(key, limit, windowMs)).toEqual({
      allowed: true,
      retryAfterSec: 0,
    });
    expect(checkRateLimit(key, limit, windowMs)).toEqual({
      allowed: true,
      retryAfterSec: 0,
    });
    expect(checkRateLimit(key, limit, windowMs)).toEqual({
      allowed: true,
      retryAfterSec: 0,
    });

    const blocked = checkRateLimit(key, limit, windowMs);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);

    const res = rateLimitExceededResponse(blocked.retryAfterSec);
    expect(res.status).toBe(429);
    expect(res.headers.get('Retry-After')).toBe(String(blocked.retryAfterSec));
  });

  it('isolates rate limit counters across distinct keys and IPs', () => {
    const suffix = crypto.randomUUID();
    const keyA = `audit:203.0.113.10:${suffix}`;
    const keyB = `audit:203.0.113.11:${suffix}`;

    expect(checkRateLimit(keyA, 1, 60_000).allowed).toBe(true);
    expect(checkRateLimit(keyA, 1, 60_000).allowed).toBe(false);

    // Separate IP / key remains unaffected
    expect(checkRateLimit(keyB, 1, 60_000)).toEqual({
      allowed: true,
      retryAfterSec: 0,
    });
  });

  it('never keeps a raw IP address, or the key it came in, in the store', () => {
    const ip = '198.51.100.77';
    checkRateLimit(`telemetry:${ip}`, 5, 60_000);
    checkRateLimit(`audit:${ip}`, 5, 60_000);

    const store = (globalThis as unknown as Record<string, Map<string, number[]>>)
      .__wtfearRateLimitStore__;
    const keys = [...store.keys()];
    expect(keys.length).toBeGreaterThan(0);
    for (const k of keys) {
      expect(k).not.toContain(ip);
      expect(k).not.toContain('telemetry:');
      expect(k).not.toContain('audit:');
      expect(k).toMatch(/^[0-9a-f]{64}$/);
    }
  });

  it('keeps counting across midnight UTC, when the hash changes', () => {
    vi.useFakeTimers();
    const beforeMidnight = new Date('2026-12-22T23:59:50.000Z').getTime();
    vi.setSystemTime(beforeMidnight);
    const key = `telemetry:203.0.113.200:${crypto.randomUUID()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);

    vi.setSystemTime(beforeMidnight + 20_000); // 00:00:10 the next day
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(false);
  });

  it('recovers capacity cleanly once the sliding window expires', () => {
    vi.useFakeTimers();
    const start = new Date('2026-11-28T10:00:00.000Z').getTime();
    vi.setSystemTime(start);

    const key = `test-rl-window-${crypto.randomUUID()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(false);

    vi.setSystemTime(start + 10_001);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
  });
});
