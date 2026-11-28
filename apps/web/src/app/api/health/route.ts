import { NextResponse } from 'next/server';
import { checkDatabaseHealth } from '@/lib/db';
import { isAdminAuthConfigured } from '@/lib/auth/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(): Promise<NextResponse> {
  try {
    const dbHealth = await checkDatabaseHealth();
    const emailProviderConfigured = Boolean(
      process.env.RESEND_API_KEY?.trim() ||
        process.env.SMTP_HOST?.trim() ||
        process.env.SMTP_PASS?.trim()
    );
    const adminAuthConfigured = isAdminAuthConfigured();

    const ok = dbHealth.status !== 'error';
    const status = ok ? 200 : 503;

    return NextResponse.json(
      {
        ok,
        database: dbHealth.status,
        ...(dbHealth.latencyMs !== undefined ? { latencyMs: dbHealth.latencyMs } : {}),
        emailProviderConfigured,
        adminAuthConfigured,
        timestamp: new Date().toISOString(),
      },
      {
        status,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (err: unknown) {
    console.error('[API /health Error]', err);
    return NextResponse.json(
      {
        ok: false,
        database: 'error',
        emailProviderConfigured: false,
        adminAuthConfigured: false,
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  }
}
