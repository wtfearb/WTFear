import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const {
  createAuditLeadMock,
  upsertVisitorSessionMock,
  recordActivityEventMock,
  sendAuditEmailsMock,
} = vi.hoisted(() => ({
  createAuditLeadMock: vi.fn(async (lead: Record<string, unknown>) => ({ lead, durable: true })),
  upsertVisitorSessionMock: vi.fn(async (s: Record<string, unknown>) => ({
    ...s,
    id: s.id || 'sid_mock_audit',
  })),
  recordActivityEventMock: vi.fn(async (evt: Record<string, unknown>) => evt),
  sendAuditEmailsMock: vi.fn(async () => ({
    studioEmailSent: true,
    visitorEmailSent: true,
    emailDispatched: true,
    errors: [],
  })),
}));

vi.mock('@/lib/db', () => ({
  saveAuditLead: createAuditLeadMock,
  upsertVisitorSession: upsertVisitorSessionMock,
  recordActivityEvent: recordActivityEventMock,
}));

vi.mock('@/lib/email/mailer', () => ({
  sendAuditEmails: sendAuditEmailsMock,
}));

import { POST } from '@/app/api/audit/route';

let ipCounter = 1;
function makeAuditRequest(
  payload: Record<string, unknown> | string,
  headers: Record<string, string> = {}
): NextRequest {
  const ip = `198.51.100.${ipCounter++}`;
  const rawBody = typeof payload === 'string' ? payload : JSON.stringify(payload);
  return new NextRequest('http://localhost/api/audit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
      ...headers,
    },
    body: rawBody,
  });
}

describe('POST /api/audit validation & booking contract', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('refuses a form sent from another website', async () => {
    const res = await POST(
      makeAuditRequest(
        { email: 'visitor@example.com', domains: ['support'] },
        { 'sec-fetch-site': 'cross-site' }
      )
    );
    expect(res.status).toBe(403);
    expect(sendAuditEmailsMock).not.toHaveBeenCalled();
  });

  it('stores popup domains and never returns a lead score or tier to the browser', async () => {
    const res = await POST(
      makeAuditRequest({
        email: 'owner@gmail.com',
        domains: ['ai-automation', 'website'],
        focusArea: 'AI automation, Website',
        description: 'What if our orders came in on WhatsApp?',
      })
    );
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.leadScore).toBeUndefined();
    expect(data.leadTier).toBeUndefined();
    expect(res.headers.get('X-Lead-Tier')).toBeNull();
    expect(data.message).toBe('Thanks. We will reply to you at owner@gmail.com.');

    const lead = createAuditLeadMock.mock.calls[0][0] as Record<string, unknown>;
    expect((lead.calculatorSnapshotJson as Record<string, unknown>).domains).toEqual([
      'ai-automation',
      'website',
    ]);
  });

  it('takes a phone number instead of an email', async () => {
    const res = await POST(makeAuditRequest({ phone: '98765 43210', channel: 'email' }));
    expect(res.status).toBe(200);
    expect((await res.json()).message).toContain('+919876543210');
    const lead = createAuditLeadMock.mock.calls[0][0] as Record<string, unknown>;
    expect(lead.workEmail).toBe('+919876543210');
    const [mail] = sendAuditEmailsMock.mock.calls[0] as unknown as [Record<string, unknown>];
    expect(mail.phone).toBe('+919876543210');
    expect(mail.email).toBeUndefined();
  });

  it('refuses a lead with nothing to reply to', async () => {
    for (const body of [{}, { phone: '12345' }, { phone: 'call me' }, { email: '', phone: '' }])
      expect((await POST(makeAuditRequest(body))).status).toBe(400);
    expect(createAuditLeadMock).not.toHaveBeenCalled();
  });

  it('scores a free email address the same as a company address', async () => {
    const free = await POST(makeAuditRequest({ email: 'a@gmail.com', domains: ['website'] }));
    const company = await POST(makeAuditRequest({ email: 'a@acme.io', domains: ['website'] }));
    expect(free.status).toBe(200);
    expect(company.status).toBe(200);
    expect(createAuditLeadMock).toHaveBeenCalledTimes(2);
    const [freeScore, companyScore] = createAuditLeadMock.mock.calls.map(
      (c) => (c[0] as Record<string, unknown>).leadScore
    );
    expect(typeof freeScore).toBe('number');
    expect(typeof companyScore).toBe('number');
    expect(freeScore).toBe(companyScore);
  });

  it('keeps every chosen topic and routes support requests to the support inbox', async () => {
    await POST(
      makeAuditRequest({ email: 'ops@acme.io', domains: ['internal-tool', 'saas', 'support'] })
    );
    const call = sendAuditEmailsMock.mock.calls[0] as unknown as [Record<string, unknown>];
    expect(call[0].focusArea).toBe(
      'Management system or internal tool, Custom SaaS or white-label product, Technical support and maintenance'
    );
    expect(call[0].isSupport).toBe(true);
  });

  it('drops repeated and unknown topics so they cannot pad the lead', async () => {
    await POST(makeAuditRequest({ email: 'a@acme.io', domains: ['website'] }));
    await POST(
      makeAuditRequest({
        email: 'b@acme.io',
        domains: ['website', 'website', 'website', 'made-up', 'another-fake'],
      })
    );
    const [plain, padded] = createAuditLeadMock.mock.calls.map(
      (c) => c[0] as Record<string, unknown>
    );
    expect((padded.calculatorSnapshotJson as Record<string, unknown>).domains).toEqual(['website']);
    expect(padded.leadScore).toBe(plain.leadScore);
  });

  it('routes to support only when the support topic is chosen, not on free text', async () => {
    await POST(
      makeAuditRequest({ email: 'c@acme.io', focusArea: 'Support our data pipeline costs' })
    );
    const call = sendAuditEmailsMock.mock.calls[0] as unknown as [Record<string, unknown>];
    expect(call[0].isSupport).toBe(false);
  });

  it('refuses to confirm when the lead was neither saved nor emailed', async () => {
    createAuditLeadMock.mockImplementationOnce(async (lead: Record<string, unknown>) => ({
      lead,
      durable: false,
    }));
    sendAuditEmailsMock.mockImplementationOnce(async () => ({
      studioEmailSent: false,
      visitorEmailSent: false,
      emailDispatched: false,
      errors: [],
    }));
    const res = await POST(makeAuditRequest({ email: 'x@acme.io', domains: ['website'] }));
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });

  it('accepts a valid booking payload with ONLY email (optional Short Description) and Custom Topic', async () => {
    const req = makeAuditRequest({
      email: 'Founder@Acme.io',
      focusArea: 'Mobile App & CRM Sync',
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.referenceId).toMatch(/^WTFB-\d{4}-/);

    expect(createAuditLeadMock).toHaveBeenCalledTimes(1);
    const persistedLead = createAuditLeadMock.mock.calls[0][0] as Record<string, unknown>;
    expect(persistedLead.workEmail).toBe('founder@acme.io');
    expect(persistedLead.bottleneckDescription).toBe('No additional description provided.');
    expect((persistedLead.calculatorSnapshotJson as Record<string, unknown>).focusArea).toBe(
      'Mobile App & CRM Sync'
    );
  });

  it('rejects invalid or empty email addresses with 400 INVALID_EMAIL', async () => {
    for (const badEmail of ['', '   ', 'not-an-email', 'missing@tld', `${'a'.repeat(250)}@x.com`]) {
      const res = await POST(makeAuditRequest({ email: badEmail }));
      const data = await res.json();
      expect(res.status).toBe(400);
      expect(data.error).toBe('INVALID_EMAIL');
    }
    expect(createAuditLeadMock).not.toHaveBeenCalled();
  });

  it('rejects oversized bottleneck descriptions (>3000 chars) and oversized names (>120 chars) with 400', async () => {
    const tooLongDescRes = await POST(
      makeAuditRequest({
        email: 'cto@enterprise.io',
        bottleneckDescription: 'x'.repeat(3001),
      })
    );
    expect(tooLongDescRes.status).toBe(400);
    expect((await tooLongDescRes.json()).error).toBe('BOTTLENECK_TOO_LONG');

    const tooLongNameRes = await POST(
      makeAuditRequest({
        email: 'cto@enterprise.io',
        name: 'n'.repeat(121),
      })
    );
    expect(tooLongNameRes.status).toBe(400);
    expect((await tooLongNameRes.json()).error).toBe('NAME_TOO_LONG');
    expect(createAuditLeadMock).not.toHaveBeenCalled();
  });

  it('rejects requests when any honeypot trap field is populated', async () => {
    for (const trapField of ['website', 'honeypot', '_gotcha', '_hp']) {
      const res = await POST(
        makeAuditRequest({
          email: 'bot@spam.example',
          [trapField]: 'http://spam.example',
        })
      );
      const data = await res.json();
      expect(res.status).toBe(400);
      expect(data.error).toBe('INVALID_REQUEST');
    }
    expect(createAuditLeadMock).not.toHaveBeenCalled();
    expect(sendAuditEmailsMock).not.toHaveBeenCalled();
  });
});
