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
