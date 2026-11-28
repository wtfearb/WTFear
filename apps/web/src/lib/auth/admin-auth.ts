/**
 * @file Admin Authentication & Token Verification
 * @description Edge-compatible fail-closed Web Crypto HMAC-SHA256 authentication with constant-time verification.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'wtfear_admin_session';

const TOKEN_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

/**
 * Constant-time string comparison resistant to timing side-channels.
 */
export function constantTimeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const bufA = encoder.encode(a);
  const bufB = encoder.encode(b);
  const len = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;

  for (let i = 0; i < len; i++) {
    const byteA = i < bufA.length ? bufA[i] : 0;
    const byteB = i < bufB.length ? bufB[i] : 0;
    diff |= byteA ^ byteB;
  }

  return diff === 0;
}

export function getAdminSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[AdminAuth] ADMIN_SESSION_SECRET env var is not configured.');
    }
    return null;
  }
  return secret;
}

export function getAdminPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!password) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[AdminAuth] ADMIN_PASSWORD env var is not configured.');
    }
    return null;
  }
  return password;
}

export function isAdminAuthConfigured(): boolean {
  const password = process.env.ADMIN_PASSWORD?.trim();
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  return Boolean(password && secret);
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Generates an HMAC-SHA256 signed session token over `${timestamp}.${nonce}`.
 */
export async function createAdminToken(): Promise<string> {
  const secret = getAdminSecret();
  const password = getAdminPassword();
  if (!secret || !password) {
    throw new Error('Admin authentication environment variables are not configured.');
  }

  const timestamp = Date.now().toString();
  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);
  const nonce = bytesToHex(nonceBytes);

  const payload = `${timestamp}.${nonce}`;
  const key = await importHmacKey(secret);
  const signatureBuffer = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(payload)
  );
  const signatureHex = bytesToHex(new Uint8Array(signatureBuffer));

  return `${payload}.${signatureHex}`;
}

/**
 * Verifies HMAC-SHA256 signed session token using constant-time digest comparison and 7-day expiry.
 * Fails closed whenever secrets/passwords are unconfigured.
 */
export async function verifyAdminToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;

  const secret = getAdminSecret();
  const password = getAdminPassword();
  if (!secret || !password) {
    return false;
  }

  const parts = token.split('.');
  if (parts.length !== 3) return false;

  const [timestampStr, nonce, providedSignatureHex] = parts;
  if (!/^\d+$/.test(timestampStr)) return false;
  if (!/^[0-9a-f]{16,64}$/i.test(nonce)) return false;
  if (!/^[0-9a-f]{64}$/i.test(providedSignatureHex)) return false;

  const timestamp = Number(timestampStr);
  if (!Number.isFinite(timestamp)) return false;

  const now = Date.now();
  if (now - timestamp > TOKEN_MAX_AGE_MS || timestamp > now + 60_000) {
    return false;
  }

  try {
    const payload = `${timestampStr}.${nonce}`;
    const key = await importHmacKey(secret);
    const expectedBuffer = await crypto.subtle.sign(
      'HMAC',
      key,
      new TextEncoder().encode(payload)
    );
    const expectedHex = bytesToHex(new Uint8Array(expectedBuffer));

    return constantTimeEqual(expectedHex, providedSignatureHex.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * Defense-in-depth auth guard for every /api/admin/* route handler.
 * Returns a 401 JSON NextResponse if invalid or missing, or null when authorized.
 */
export async function requireAdminAuth(
  request: NextRequest
): Promise<NextResponse | null> {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const isValid = await verifyAdminToken(token);
  if (!isValid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
