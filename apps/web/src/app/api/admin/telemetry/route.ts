import { requireAdminAuth } from '@/lib/auth/admin-auth';
import { getTelemetryMetrics, getVisitorSessionSummaries, purgeOldVisitRecords } from '@/lib/db';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    // Records older than 10 days are deleted before the dashboard reads them.
    await purgeOldVisitRecords(true);
    const [metrics, sessions] = await Promise.all([
      getTelemetryMetrics(),
      getVisitorSessionSummaries(50),
    ]);

    return NextResponse.json(
      {
        metrics,
        sessions,
        syncedAt: new Date().toISOString(),
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (err: unknown) {
    console.error('[API /admin/telemetry GET Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
