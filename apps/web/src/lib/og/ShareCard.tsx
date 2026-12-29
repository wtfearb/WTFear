import { LOGO_BOX, LOGO_GLYPHS } from '@/components/layout/Logo';
import { isName } from '@/lib/cased';
import { LOOKS } from '@/lib/content/looks';
import type { OgCardSpec } from '@/lib/og/og-registry';
import type React from 'react';

const NIGHT = '#0b0b0d';
const PAPER = '#faf8f5';
const EMBER = '#ff4d1c';

function Wordmark({ ink, red }: { ink: string; red: string }): React.ReactElement {
  return (
    <svg width="236" height="44" viewBox={LOGO_BOX} role="img" aria-label="WTFearB">
      {LOGO_GLYPHS.map(([id, d]) => (
        <path key={id} fillRule="evenodd" fill={id === 't' || id === 'b' ? red : ink} d={d} />
      ))}
    </svg>
  );
}

/** The biggest size at which the title stays inside its column. */
function sizeOf(title: string, narrow: boolean): number {
  const longest = Math.max(...title.split(' ').map((w) => w.length));
  const n = title.length;
  const size = n <= 24 ? 124 : n <= 34 ? 106 : n <= 48 ? 88 : 72;
  return narrow ? Math.min(n > 24 ? 62 : 84, Math.floor(730 / longest)) : size;
}

/**
 * The picture a link shows on WhatsApp, LinkedIn or X: the site's night sheet, huge capitals and
 * one serif word. Projects use their own colours and product photo.
 */
export function ShareCard({
  card,
  photo,
}: { card: OgCardSpec; photo?: string }): React.ReactElement {
  const look = card.look ? LOOKS[card.look] : undefined;
  const back = look ? look.soft : NIGHT;
  const ink = look ? look.deep : PAPER;
  const accent = look ? look.pop : EMBER;
  const words = card.title.split(' ');
  const size = sizeOf(card.title, Boolean(photo));
  // A project's name is a name, so no word of it is set apart.
  const serifAt = photo || words.length < 2 ? -1 : words.length - 1;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: back,
        color: ink,
        fontFamily: 'Display',
      }}
    >
      <div
        style={{
          width: photo ? 580 : 1200,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: photo ? '56px 40px 52px 56px' : '60px 64px 56px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Wordmark ink={ink} red={look ? '#dc381f' : EMBER} />
          {photo ? null : (
            <span
              style={{
                backgroundColor: EMBER,
                color: NIGHT,
                borderRadius: 40,
                padding: '10px 24px',
                fontSize: 26,
                fontWeight: 500,
              }}
            >
              {card.badge}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {photo ? (
            <span
              style={{
                alignSelf: 'flex-start',
                backgroundColor: look?.main ?? EMBER,
                color: look?.on ?? NIGHT,
                borderRadius: 40,
                padding: '9px 20px',
                marginBottom: 24,
                fontSize: 23,
                fontWeight: 500,
              }}
            >
              {card.badge}
            </span>
          ) : null}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              fontSize: size,
              lineHeight: 0.98,
              letterSpacing: '-0.045em',
              columnGap: size * 0.22,
            }}
          >
            {words.map((w, i) =>
              i === serifAt ? (
                <span
                  key={w}
                  style={{
                    fontFamily: 'Serif',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: size * 1.12,
                    letterSpacing: '-0.02em',
                    color: accent,
                  }}
                >
                  {/^[A-Z]{2,}/.test(w) || isName(w) ? w : w.toLowerCase()}
                </span>
              ) : (
                <span key={w} style={{ fontWeight: 800 }}>
                  {isName(w) ? w : w.toUpperCase()}
                </span>
              )
            )}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: photo ? 27 : 28,
            lineHeight: 1.3,
            fontWeight: 500,
          }}
        >
          <span style={{ opacity: 0.8 }}>{card.duration}</span>
          {photo ? null : <span>www.wtfearb.com</span>}
        </div>
      </div>
      {photo ? (
        <div
          style={{
            display: 'flex',
            position: 'relative',
            width: 620,
            height: 630,
            padding: '24px 24px 24px 0',
          }}
        >
          <img
            src={photo}
            alt=""
            width={596}
            height={582}
            style={{
              objectFit: 'cover',
              borderRadius: 32,
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: 20,
              bottom: 44,
              backgroundColor: PAPER,
              color: NIGHT,
              borderRadius: 30,
              padding: '7px 18px',
              fontSize: 21,
              fontWeight: 500,
            }}
          >
            Sample screen
          </span>
        </div>
      ) : null}
    </div>
  );
}
