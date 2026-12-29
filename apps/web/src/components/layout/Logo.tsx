import type React from 'react';

/**
 * The WTFearB wordmark, from public/brand/wtfearb-wordmark-*.svg with its traced edges straightened.
 * The outlines are printed once per page (LogoSprite) and every other logo points at them, so the
 * header needs no script for it. Black letters take the text colour; T and B stay brand red.
 */
export const LOGO_GLYPHS = [
  ['w', 'M2 2L78 161L112 161L163 63L212 160L234 104L184 4L148 4L98 99L50 2Z'],
  ['t', 'M423 3L245 3L228 41L264 41L265 44L238 98L212 161L249 161L310 41L394 41Z'],
  ['f', 'M291 99L351 99L372 64L309 64Z'],
  [
    'e',
    'M476 73L466 61L408 61L383 75L346 143L348 147L360 161L429 161L443 137L382 137L381 134L390 118L454 118ZM443 82L435 97L403 97L411 82Z',
  ],
  [
    'a',
    'M595 61L519 61L493 76L458 145L470 161L558 161L572 137L557 137L556 134ZM553 83L524 137L491 137L521 83Z',
  ],
  ['r', 'M697 73L687 61L624 61L571 161L601 161L642 82L667 82L660 98L685 98Z'],
  [
    'b',
    'M666 161L802 161L837 143L868 91L850 66L876 25L859 4L748 4ZM820 90L797 127L726 127L747 90ZM763 58L776 35L826 35L813 58Z',
  ],
] as const;

export const LOGO_PARTS = LOGO_GLYPHS.map(([id]) => `#logo-${id}`);
export const LOGO_BOX = '0 0 878 163';

export function LogoSprite(): React.ReactElement {
  return (
    <svg className="logo-sprite" width="0" height="0" aria-hidden="true">
      <defs>
        {LOGO_GLYPHS.map(([id, d]) => (
          <path
            key={id}
            id={`logo-${id}`}
            fillRule="evenodd"
            fill={id === 't' || id === 'b' ? 'var(--logo-red)' : 'currentColor'}
            d={d}
          />
        ))}
        {/* The arrow tip of the moving diagrams, shared the same way. */}
        <marker
          id="flow-tip"
          viewBox="0 0 10 10"
          refX="4"
          refY="5"
          markerWidth="4.4"
          markerHeight="4.4"
          orient="auto"
        >
          <path d="M1 1L8 5L1 9Z" fill="#a39b90" />
        </marker>
        <g id="logo-all">
          {LOGO_GLYPHS.map(([id]) => (
            <use key={id} href={`#logo-${id}`} />
          ))}
        </g>
      </defs>
    </svg>
  );
}
