import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sendAuditEmails } from '../lib/email/mailer';

const base = {
  referenceId: 'WTFB-TEST',
  email: 'visitor@acme.io',
  focusArea: 'Website',
  bottleneckDescription: '',
  source: 'modal' as const,
};

describe('sendAuditEmails visitor receipt', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('SMTP_HOST', '');
    vi.stubEnv('SMTP_PASS', '');
    // Studio send fails, any other send succeeds.
    fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body)) as { to: string[] };
      const toVisitor = body.to[0] === base.email;
      return new Response(toVisitor ? '{}' : 'down', { status: toVisitor ? 200 : 500 });
    });
    vi.stubGlobal('fetch', fetchMock);
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('holds the receipt when the lead was not saved and the studio email failed', async () => {
    const result = await sendAuditEmails({ ...base, leadSaved: false });
    expect(result.studioEmailSent).toBe(false);
    expect(result.visitorEmailSent).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('sends the receipt when the lead is saved, even if the studio email failed', async () => {
    const result = await sendAuditEmails({ ...base, leadSaved: true });
    expect(result.visitorEmailSent).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
