import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NextRequest } from 'next/server';

const { upsertVisitorSessionMock, recordActivityEventMock } = vi.hoisted(() => ({
  upsertVisitorSessionMock: vi.fn(async (session: Record<string, unknown>) => ({
    ...session,
    id: session.id || 'sid_test_telemetry',
  })),
  recordActivityEventMock: vi.fn(async (event: Record<string, unknown>) => event),
}));

vi.mock('@/lib/db', () => ({
  upsertVisitorSession: upsertVisitorSessionMock,
  recordActivityEvent: recordActivityEventMock,
  purgeOldVisitRecords: vi.fn(async () => undefined),
}));

import { POST } from '@/app/api/telemetry/route';

let ipCounter = 100;
function makeTelemetryRequest(
  payload: Record<string, unknown>,
  extraHeaders: Record<string, string> = {
    'sec-fetch-site': 'same-origin',
    origin: 'https://www.wtfearb.tech',
  }
): NextRequest {
  const ip = `203.0.113.${ipCounter++}`;
  return new NextRequest('http://localhost/api/telemetry', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0',
      ...extraHeaders,
    },
    body: JSON.stringify(payload),
  });
}

describe('POST /api/telemetry validation & route exclusion', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('accepts allowlisted event types cleanly', async () => {
    const allowedEvents = [
      'page_view',
      'cta_click',
      'scroll_depth',
      'page_exit',
      'audit_submit',
    ] as const;

    for (const eventType of allowedEvents) {
      const res = await POST(
        makeTelemetryRequest({
          sessionToken: 'sid_human_123',
          currentPath: '/services',
          event: {
            eventType,
            targetLabel: `Event ${eventType}`,
            payloadJson: { sample: true },
          },
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.success).toBe(true);
    }

    expect(upsertVisitorSessionMock).toHaveBeenCalledTimes(allowedEvents.length);
    expect(recordActivityEventMock).toHaveBeenCalledTimes(allowedEvents.length);
  });

  it('refuses requests from other sites with 403 and records nothing', async () => {
    const payload = { sessionToken: 'tok_cross_site', currentPath: '/', eventType: 'page_view' };
    const crossSite = await POST(
      makeTelemetryRequest(payload, {
        'sec-fetch-site': 'cross-site',
        origin: 'https://attacker.example',
      })
    );
    const noOrigin = await POST(makeTelemetryRequest(payload, {}));
    const plainHttp = await POST(
      makeTelemetryRequest(payload, { 'sec-fetch-site': 'same-origin', origin: 'http://www.wtfearb.tech' })
    );
    const lookAlike = await POST(
      makeTelemetryRequest(payload, { origin: 'https://wtfearb.tech.evil.com' })
    );
    const lookAlikeReferer = await POST(
      makeTelemetryRequest(payload, { referer: 'https://wtfearb.tech.evil.com/' })
    );
    for (const res of [crossSite, noOrigin, plainHttp, lookAlike, lookAlikeReferer]) {
      expect(res.status).toBe(403);
    }
    expect(upsertVisitorSessionMock).not.toHaveBeenCalled();
    expect(recordActivityEventMock).not.toHaveBeenCalled();
  });

  it('rejects unknown event types with 400 and skips database writes', async () => {
    for (const invalidType of ['script_inject', 'arbitrary_event', 42]) {
      const res = await POST(
        makeTelemetryRequest({
          sessionToken: 'sid_probe_123',
          currentPath: '/',
          event: { eventType: invalidType },
        })
      );
      expect(res.status).toBe(400);
    }

    expect(upsertVisitorSessionMock).not.toHaveBeenCalled();
    expect(recordActivityEventMock).not.toHaveBeenCalled();
  });

  it('rejects oversized event payloads (>2048 bytes) and missing required identifiers', async () => {
    const missingTokenRes = await POST(
      makeTelemetryRequest({
        currentPath: '/',
      })
    );
    expect(missingTokenRes.status).toBe(400);

    const oversizedPayloadRes = await POST(
      makeTelemetryRequest({
        sessionToken: 'sid_big_payload',
        currentPath: '/',
        event: {
          eventType: 'cta_click',
          payloadJson: { blob: 'x'.repeat(2100) },
        },
      })
    );
    expect(oversizedPayloadRes.status).toBe(400);
    expect(recordActivityEventMock).not.toHaveBeenCalled();
  });

  it('ignores /about/admin and legacy /admin routes cleanly', async () => {
    for (const adminPath of ['/about/admin', '/about/admin/login', '/admin', '/admin/login']) {
      const res = await POST(
        makeTelemetryRequest({
          sessionToken: 'sid_admin_ignore',
          currentPath: adminPath,
          event: { eventType: 'page_view' },
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data).toEqual({ success: true, ignored: true });
    }

    expect(upsertVisitorSessionMock).not.toHaveBeenCalled();
    expect(recordActivityEventMock).not.toHaveBeenCalled();
  });
});
