/**
 * @file In-Memory Sliding-Window Rate Limiter & Payload Size Guard
 * @description Lightweight per-IP sliding-window rate limiting and bounded JSON body parser for Next.js API routes.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

interface RateLimitResult {
  readonly allowed: boolean;
  readonly retryAfterSec: number;
}

const STORE_KEY = '__wtfearRateLimitStore__';

function getStore(): Map<string, number[]> {
  const g = globalThis as unknown as Record<string, Map<string, number[]> | undefined>;
  if (!g[STORE_KEY]) {
    g[STORE_KEY] = new Map<string, number[]>();
  }
  return g[STORE_KEY]!;
}

/**
 * Extracts client IP address cleanly from Vercel/Cloudflare proxy headers.
 */
export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('cf-connecting-ip')?.trim() ||
    '127.0.0.1'
  );
}

/**
 * Sliding-window per-key rate limiter.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const store = getStore();
  const now = Date.now();
  const windowStart = now - windowMs;

  // Periodic cleanup to keep memory bounded
  if (store.size > 5000) {
    for (const [k, timestamps] of store.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        store.delete(k);
      } else {
        store.set(k, valid);
      }
    }
  }

  const existing = store.get(key) || [];
  const validTimestamps = existing.filter((ts) => ts > windowStart);

  if (validTimestamps.length >= limit) {
    const oldest = validTimestamps[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    store.set(key, validTimestamps);
    return { allowed: false, retryAfterSec };
  }

  validTimestamps.push(now);
  store.set(key, validTimestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export function rateLimitExceededResponse(retryAfterSec: number): NextResponse {
  return NextResponse.json(
    {
      ok: false,
      error: 'Too many requests. Please try again later.',
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(retryAfterSec),
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
}

/**
 * Safely parses a JSON request body while strictly enforcing maximum byte size (both header & actual body).
 */
export async function parseJsonBodyWithLimit(
  request: NextRequest,
  maxBytes: number
): Promise<
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; response: NextResponse }
> {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        ok: false,
        response: NextResponse.json(
          { ok: false, error: 'Payload too large' },
          { status: 413 }
        ),
      };
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Invalid request body' },
        { status: 400 }
      ),
    };
  }

  const actualBytes = new TextEncoder().encode(rawText).byteLength;
  if (actualBytes > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Payload too large' },
        { status: 413 }
      ),
    };
  }

  if (!rawText.trim()) {
    return { ok: true, data: {} };
  }

  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        ok: false,
        response: NextResponse.json(
          { ok: false, error: 'Invalid JSON payload' },
          { status: 400 }
        ),
      };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Malformed JSON body' },
        { status: 400 }
      ),
    };
  }
}
