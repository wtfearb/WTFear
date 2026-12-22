import { createHmac, randomBytes } from 'node:crypto';

/**
 * Keyed, day-scoped hashing for values that must not be kept in the clear,
 * such as a visitor's IP address in the rate limiter or the IPinfo cache.
 *
 * The secret comes from RATE_LIMIT_SECRET. Without it, each server instance
 * makes its own random secret at start-up; that is enough while these stores
 * live in memory, because a hash only has to match within one instance.
 * Nothing secret is hardcoded.
 */
let processSecret: Buffer | null = null;

function secret(): Buffer | string {
  const fromEnv = process.env.RATE_LIMIT_SECRET?.trim();
  if (fromEnv) return fromEnv;
  if (!processSecret) processSecret = randomBytes(32);
  return processSecret;
}

/** The UTC day a timestamp falls on, as YYYY-MM-DD. The hash changes every day. */
export function utcDay(nowMs: number): string {
  return new Date(nowMs).toISOString().slice(0, 10);
}

/** HMAC-SHA256 of `value`, scoped to the UTC day of `nowMs`. Returns hex. */
export function dailyKeyedHash(value: string, nowMs: number = Date.now()): string {
  return createHmac('sha256', secret()).update(`${utcDay(nowMs)}\n${value}`).digest('hex');
}
