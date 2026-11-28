import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import { resolveOgCard } from '@/lib/og/og-registry';

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable',
} as const;

export async function GET(req: NextRequest): Promise<ImageResponse> {
  const { searchParams } = new URL(req.url);
  const card = resolveOgCard(searchParams.get('slug'));

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0C0D10',
          color: '#F9F9FB',
          padding: '64px',
          border: '2px solid #262932',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#C83E1B', fontSize: 22, letterSpacing: '0.12em', fontWeight: 700 }}>
            {card.badge.slice(0, 56)}
          </span>
          <span style={{ color: '#9CA3AF', fontSize: 20 }}>www.wtfearb.tech</span>
        </div>
        <div
          style={{
            fontSize: card.title.length > 70 ? 46 : 54,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            maxWidth: '1020px',
          }}
        >
          {card.title.slice(0, 120)}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #262932',
            paddingTop: '28px',
            fontSize: 21,
            color: '#9CA3AF',
          }}
        >
          <span>{card.duration.slice(0, 64)}</span>
          <span style={{ color: '#10B981' }}>LCP &lt; 1.2s · Golden Eval Gate · Next.js 15 + FastAPI</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: CACHE_HEADERS,
    }
  );
}
