import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  constantTimeEqual,
  createAdminToken,
  getAdminPassword,
  getAdminSecret,
  requireAdminAuth,
  verifyAdminToken,
} from '@/lib/auth/admin-auth';

const TEST_PASSWORD = 'super-strong-test-password-2026';
const TEST_SECRET = 'hmac-signing-secret-at-least-32-bytes';

describe('admin-auth defensive security guarantees', () => {
  beforeEach(() => {
    vi.stubEnv('ADMIN_PASSWORD', TEST_PASSWORD);
    vi.stubEnv('ADMIN_SESSION_SECRET', TEST_SECRET);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it('fails closed when ADMIN_PASSWORD or ADMIN_SESSION_SECRET is unset or blank', async () => {
    const validToken = await createAdminToken();
    expect(await verifyAdminToken(validToken)).toBe(true);

    vi.stubEnv('ADMIN_PASSWORD', '');
    expect(getAdminPassword()).toBeNull();
    expect(await verifyAdminToken(validToken)).toBe(false);
    await expect(createAdminToken()).rejects.toThrow();

    vi.stubEnv('ADMIN_PASSWORD', TEST_PASSWORD);
    vi.stubEnv('ADMIN_SESSION_SECRET', '   ');
    expect(getAdminSecret()).toBeNull();
    expect(await verifyAdminToken(validToken)).toBe(false);
    await expect(createAdminToken()).rejects.toThrow();
  });

  it('verifies a valid token created by createAdminToken()', async () => {
    const token = await createAdminToken();
    expect(token.split('.')).toHaveLength(3);
    expect(await verifyAdminToken(token)).toBe(true);

    const authorizedReq = new NextRequest('http://localhost/api/admin/telemetry', {
      headers: {
        cookie: `${ADMIN_COOKIE_NAME}=${token}`,
      },
    });
    expect(await requireAdminAuth(authorizedReq)).toBeNull();
  });

  it('rejects missing, malformed, and tampered tokens', async () => {
    const validToken = await createAdminToken();
    const [ts, nonce, sig] = validToken.split('.');

    expect(await verifyAdminToken(undefined)).toBe(false);
    expect(await verifyAdminToken(null)).toBe(false);
    expect(await verifyAdminToken('')).toBe(false);
    expect(await verifyAdminToken('invalid-token')).toBe(false);
    expect(await verifyAdminToken(`${ts}.${nonce}`)).toBe(false);
    expect(await verifyAdminToken(`notanumber.${nonce}.${sig}`)).toBe(false);

    // Tamper 1 character in signature & timestamp
    const tamperedSigChar = sig[0] === 'a' ? 'b' : 'a';
    expect(await verifyAdminToken(`${ts}.${nonce}.${tamperedSigChar}${sig.slice(1)}`)).toBe(false);
    expect(await verifyAdminToken(`${Number(ts) + 1}.${nonce}.${sig}`)).toBe(false);

    const unauthReq = new NextRequest('http://localhost/api/admin/leads', {
      headers: {
        cookie: `${ADMIN_COOKIE_NAME}=${ts}.${nonce}.${tamperedSigChar}${sig.slice(1)}`,
      },
    });
    const guardRes = await requireAdminAuth(unauthReq);
    expect(guardRes?.status).toBe(401);
  });

  it('rejects expired tokens (>7 days) and future-skewed tokens (>60s)', async () => {
    vi.useFakeTimers();
    const baseTime = new Date('2026-11-01T12:00:00.000Z').getTime();
    vi.setSystemTime(baseTime);

    const token = await createAdminToken();
    expect(await verifyAdminToken(token)).toBe(true);

    // Advance past 7-day max age (+ 5 seconds)
    vi.setSystemTime(baseTime + 7 * 24 * 60 * 60 * 1000 + 5_000);
    expect(await verifyAdminToken(token)).toBe(false);

    // Sign a token 120 seconds in the future relative to baseTime, then rewind clock
    const futureTime = baseTime + 120_000;
    vi.setSystemTime(futureTime);
    const futureToken = await createAdminToken();

    vi.setSystemTime(baseTime);
    expect(await verifyAdminToken(futureToken)).toBe(false);
  });

  it('enforces exact equality semantics in constantTimeEqual', () => {
    expect(constantTimeEqual('exact-match-123', 'exact-match-123')).toBe(true);
    expect(constantTimeEqual('', '')).toBe(true);
    expect(constantTimeEqual('abc', 'abcd')).toBe(false);
    expect(constantTimeEqual('abcd', 'abc')).toBe(false);
    expect(constantTimeEqual('abc', 'abd')).toBe(false);
    expect(constantTimeEqual('a', '')).toBe(false);
  });
});
