import { NextResponse } from 'next/server';
import { getTelemetryMetrics, getVisitorSessionSummaries } from '@/lib/db';

export async function GET(): Promise<NextResponse> {
  try {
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
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch telemetry metrics' },
      { status: 500 }
    );
  }
}
