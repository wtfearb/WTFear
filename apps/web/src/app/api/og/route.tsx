import { resolveOgCard } from '@/lib/og/og-registry';
import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable',
} as const;

export async function GET(req: NextRequest): Promise<ImageResponse> {
  const { searchParams } = new URL(req.url);
  const card = resolveOgCard(searchParams.get('slug'));

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#FAFAFA',
        color: '#141414',
        padding: '72px',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em' }}>WTFearB</span>
        <span style={{ color: '#52525B', fontSize: 24 }}>www.wtfearb.com</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ width: 72, height: 8, backgroundColor: '#DC381F', marginBottom: 32 }} />
        <div
          style={{
            fontSize: card.title.length > 60 ? 56 : 72,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            maxWidth: '1000px',
          }}
        >
          {card.title.slice(0, 120)}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '2px solid #141414',
          paddingTop: '28px',
          fontSize: 24,
          color: '#52525B',
        }}
      >
        <span>{card.duration.slice(0, 64)}</span>
        <span style={{ color: '#141414', fontWeight: 700 }}>Based in Hyderabad</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: CACHE_HEADERS,
    }
  );
}
