/**
 * Line-art drawings in the pre-redesign site's style: corner brackets, ink strokes and one
 * vermilion detail (the faint grid behind them is CSS, see .illus in site.css).
 * Static SVG strings, rendered by <Illus> on the server: no client script.
 */
const INK = '#3F414A';
const SOFT = '#9FA3B0';
const ACC = '#C83E1B';
const ACC_BG = '#FBE3DC';

const box = (x: number, y: number, w: number, h: number, extra = ''): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.2" ${extra}/>`;
const accBox = (x: number, y: number, w: number, h: number): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${ACC_BG}" stroke="${ACC}" stroke-width="1.3"/>`;
const ln = (x1: number, y1: number, x2: number, y2: number, c = SOFT, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.1" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const lines = (x: number, y: number, w: number, count: number, gap = 6): string =>
  Array.from({ length: count }, (_, i) =>
    ln(x, y + i * gap, x + (i % 2 ? w * 0.65 : w), y + i * gap)
  ).join('');
const circ = (cx: number, cy: number, r: number, c = INK, fill = '#fff'): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="1.2"/>`;
const path = (d: string, c = INK, fill = 'none', w = 1.2): string =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;

const ART = {
  // digital visibility: a search result with a map pin
  search: () =>
    box(40, 26, 140, 86) +
    ln(40, 38, 180, 38, INK) +
    circ(47, 32, 1.6, SOFT) +
    circ(53, 32, 1.6, SOFT) +
    box(52, 46, 92, 12) +
    circ(136, 52, 3.2, SOFT) +
    path('M138.5 54.5l3 3', SOFT) +
    accBox(52, 64, 116, 18) +
    ln(58, 70, 120, 70, ACC) +
    ln(58, 76, 100, 76, ACC) +
    lines(52, 92, 100, 2, 7) +
    path(
      'M160 18c-6 0-10 4.5-10 10 0 7.5 10 17 10 17s10-9.5 10-17c0-5.5-4-10-10-10z',
      ACC,
      ACC_BG
    ) +
    circ(160, 28, 3.5, ACC),
  // easier workflow: three steps joined, one automated
  workflow: () =>
    box(28, 54, 40, 28) +
    lines(34, 62, 26, 3, 6) +
    ln(68, 68, 90, 68, INK) +
    path('M86 64l4 4-4 4', INK) +
    accBox(90, 50, 44, 36) +
    path('M104 68a8 8 0 1 0 8-8', ACC) +
    path('M112 56v4h-4', ACC) +
    ln(134, 68, 156, 68, INK) +
    path('M152 64l4 4-4 4', INK) +
    box(156, 54, 40, 28) +
    path('M168 68l5 5 10-10', INK) +
    ln(48, 40, 176, 40, SOFT, '3 3') +
    ln(48, 40, 48, 54, SOFT, '3 3') +
    ln(176, 40, 176, 54, SOFT, '3 3'),
  // internal tools: a dashboard with a table and bars
  tool: () =>
    `${
      box(34, 24, 152, 90) +
      ln(34, 36, 186, 36, INK) +
      box(34, 36, 30, 78, `fill='#F7F7FA'`) +
      lines(40, 46, 18, 5, 9) +
      ln(72, 50, 178, 50) +
      ln(72, 60, 178, 60) +
      ln(72, 70, 178, 70) +
      ln(120, 44, 120, 74, SOFT)
    }<rect x='76' y='86' width='10' height='20' fill='${SOFT}'/><rect x='92' y='80' width='10' height='26' fill='${SOFT}'/><rect x='108' y='90' width='10' height='16' fill='${SOFT}'/><rect x='124' y='78' width='10' height='28' fill='${ACC}'/>${ln(144, 106, 178, 106)}${lines(146, 86, 30, 2, 8)}`,
  // custom SaaS MVP: one product, many accounts
  saas: () =>
    accBox(84, 46, 52, 40) +
    ln(92, 56, 128, 56, ACC) +
    ln(92, 64, 120, 64, ACC) +
    ln(92, 72, 126, 72, ACC) +
    box(30, 22, 34, 24) +
    box(30, 92, 34, 24) +
    box(156, 22, 34, 24) +
    box(156, 92, 34, 24) +
    ln(64, 34, 84, 52, SOFT, '3 3') +
    ln(64, 104, 84, 80, SOFT, '3 3') +
    ln(156, 34, 136, 52, SOFT, '3 3') +
    ln(156, 104, 136, 80, SOFT, '3 3') +
    circ(40, 34, 4, INK) +
    circ(40, 104, 4, INK) +
    circ(166, 34, 4, INK) +
    circ(166, 104, 4, INK),
  // prototype: a phone with a sketched screen
  prototype: () =>
    `${
      box(88, 16, 48, 104) + ln(104, 22, 120, 22, INK)
    }<rect x='94' y='30' width='36' height='22' fill='none' stroke='${SOFT}' stroke-dasharray='3 3'/>${lines(96, 60, 30, 3, 7)}${accBox(96, 86, 32, 12)}${circ(112, 112, 2.5, INK)}${path('M150 40l18-10 4 7-18 10z', INK)}${path('M150 40l-4 11 8-4', INK)}${ln(40, 60, 76, 60, SOFT, '3 3')}${ln(40, 76, 70, 76, SOFT, '3 3')}${ln(40, 92, 74, 92, SOFT, '3 3')}`,
  // projects for individuals: a person and their idea
  person: () =>
    circ(82, 50, 14) +
    path('M58 112c0-16 10.7-28 24-28s24 12 24 28', INK) +
    path(
      'M140 30c-10 0-17 7-17 16 0 6 3 10 7 13v8h20v-8c4-3 7-7 7-13 0-9-7-16-17-16z',
      ACC,
      ACC_BG
    ) +
    ln(132, 72, 148, 72, ACC) +
    ln(134, 77, 146, 77, ACC) +
    ln(110, 60, 122, 54, SOFT, '3 3'),
  // reviews: a Google-style review card with stars and a reply
  reviews: () =>
    box(40, 24, 120, 58) +
    circ(56, 40, 7) +
    ln(70, 36, 120, 36, INK) +
    ln(70, 43, 104, 43) +
    path('M60 53l2.1 4.6 5 .5-3.8 3.4 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.4 5-.5z', ACC, ACC_BG) +
    path('M76 53l2.1 4.6 5 .5-3.8 3.4 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.4 5-.5z', ACC, ACC_BG) +
    path('M92 53l2.1 4.6 5 .5-3.8 3.4 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.4 5-.5z', ACC, ACC_BG) +
    path(
      'M108 53l2.1 4.6 5 .5-3.8 3.4 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.4 5-.5z',
      ACC,
      ACC_BG
    ) +
    path(
      'M124 53l2.1 4.6 5 .5-3.8 3.4 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.4 5-.5z',
      ACC,
      ACC_BG
    ) +
    ln(52, 74, 146, 74) +
    box(76, 90, 112, 30) +
    ln(84, 100, 176, 100) +
    ln(84, 108, 150, 108) +
    path('M76 96l-10 -6', SOFT),
  // capability thumbnails
  ai: () =>
    box(24, 28, 22, 16) +
    box(24, 60, 22, 16) +
    box(24, 92, 22, 16) +
    ln(46, 36, 92, 68, SOFT, '3 3') +
    ln(46, 68, 92, 68, SOFT, '3 3') +
    ln(46, 100, 92, 68, SOFT, '3 3') +
    path('M110 48l20 11.5v23L110 94 90 82.5v-23z', ACC, ACC_BG) +
    path('M110 60l8 8-8 8-8-8z', ACC, ACC) +
    ln(130, 68, 160, 68, INK) +
    box(160, 56, 26, 24) +
    path('M166 68l5 5 9-9', INK),
  code: () =>
    box(30, 28, 110, 80) +
    ln(30, 40, 140, 40, INK) +
    lines(40, 52, 60, 4, 9) +
    accBox(110, 58, 76, 48) +
    path('M134 72l-8 10 8 10M162 72l8 10-8 10M152 70l-8 24', ACC),
  layers: () =>
    path('M110 30l50 22-50 22-50-22z', ACC, ACC_BG) +
    path('M60 68l50 22 50-22', INK) +
    path('M60 84l50 22 50-22', INK),
  api: () =>
    box(30, 52, 40, 34) +
    lines(36, 62, 26, 3, 7) +
    accBox(96, 36, 24, 66) +
    ln(108, 46, 108, 92, ACC) +
    ln(70, 69, 96, 69, INK) +
    ln(120, 50, 160, 40) +
    ln(120, 69, 160, 69) +
    ln(120, 88, 160, 98) +
    circ(166, 40, 5) +
    circ(166, 69, 5) +
    circ(166, 98, 5),
  cog: () =>
    path(
      'M110 40l6 0 2 8 7 3 7-5 5 5-5 7 3 7 8 2v6l-8 2-3 7 5 7-5 5-7-5-7 3-2 8h-6l-2-8-7-3-7 5-5-5 5-7-3-7-8-2v-6l8-2 3-7-5-7 5-5 7 5 7-3z',
      INK
    ) +
    circ(113, 69, 10, ACC, ACC_BG) +
    path('M64 52a50 50 0 0 1 20-20', ACC) +
    path('M162 86a50 50 0 0 1-20 20', ACC),
  plan: () =>
    box(40, 24, 120, 90) +
    ln(40, 46, 160, 46, SOFT) +
    ln(40, 68, 160, 68, SOFT) +
    ln(40, 90, 160, 90, SOFT) +
    ln(80, 24, 80, 114, SOFT) +
    path('M96 104L148 36', INK) +
    path('M96 104l52-12v12z', ACC, ACC_BG) +
    box(48, 30, 24, 10) +
    box(48, 52, 24, 10),
  // process stages
  discover: () =>
    `${lines(66, 30, 30, 2, 6)}<g class="m-found">${accBox(86, 54, 20, 16)}</g><g class="m-lens">${circ(96, 62, 24, INK, 'none')}${path('M114 80l20 20', INK, 'none', 2.4)}</g>`,
  scope: () =>
    `${box(64, 26, 92, 84)}<path class="m-write" pathLength="1" d="M74 44l5 5 9-9" stroke="${ACC}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="m-write m-write-2" pathLength="1" d="M74 66l5 5 9-9" stroke="${ACC}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g class="m-line">${ln(96, 46, 144, 46)}</g><g class="m-line m-line-2">${ln(96, 68, 140, 68)}</g>${ln(74, 92, 144, 92, SOFT, '3 3')}`,
  build: () =>
    `${
      box(52, 30, 116, 76) + ln(52, 42, 168, 42, INK)
    }<g class="m-block">${accBox(70, 56, 80, 36)}</g><g class="m-left">${path('M98 66l-8 8 8 8', ACC)}</g><g class="m-right">${path('M122 66l8 8-8 8', ACC)}</g>`,
  launch: () =>
    `${box(60, 54, 100, 52)}<g class="m-rise">${path('M110 24v56M96 38l14-14 14 14', ACC, 'none', 2)}</g>${ln(72, 92, 148, 92, SOFT)}`,
  maintain: () =>
    `<g class="m-turn">${path('M80 62a30 30 0 0 1 52-20', ACC, 'none', 2)}${path('M132 32v10h-10', ACC, 'none', 2)}${path('M140 76a30 30 0 0 1-52 20', INK, 'none', 2)}${path('M88 106V96h10', INK, 'none', 2)}</g>${circ(110, 69, 6, ACC, ACC_BG)}`,
  // principles
  stack: () =>
    path('M110 34l44 18-44 18-44-18z', ACC, ACC_BG) +
    path('M66 66l44 18 44-18', INK) +
    path('M66 82l44 18 44-18', INK),
  owned: () =>
    box(70, 36, 70, 56, `fill='#F7F7FA'`) +
    box(80, 44, 70, 56) +
    accBox(100, 62, 40, 26) +
    path('M114 70l-5 5 5 5M126 70l5 5-5 5', ACC),
  human: () =>
    circ(110, 66, 26, ACC, '#fff') +
    circ(110, 58, 7) +
    path('M96 82c0-8 6-13 14-13s14 5 14 13', INK) +
    path('M136 40l6-6M138 46l8-2', ACC),
  evolve: () =>
    box(76, 38, 40, 66, `fill='#F7F7FA'`) +
    path('M96 38l30-8v66l-30 8z', ACC, ACC_BG) +
    path('M128 56l18-18M138 38h8v8', ACC),
};

export type IllusKey = keyof typeof ART;

const bracket = (d: string): string =>
  `<path d="${d}" stroke="${SOFT}" stroke-width="1.25" fill="none"/>`;

/** A framed drawing (220 x 136) for cards. */
export function illusSvg(key: IllusKey): string {
  return `<svg viewBox="0 0 220 136" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">${bracket('M14 22V14h8')}${bracket('M198 14h8v8')}${bracket('M14 114v8h8')}${bracket('M198 122h8v-8')}${ART[key]()}</svg>`;
}

/** The bare drawing, cropped, for the process stage icons. */
export function iconSvg(key: IllusKey): string {
  return `<svg viewBox="44 14 132 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${ART[key]()}</svg>`;
}

/** The framed drawing recoloured for a dark panel. */
export function darkSvg(key: IllusKey): string {
  return illusSvg(key)
    .replaceAll('fill="#fff"', 'fill="#14161B"')
    .replaceAll(INK, '#C9CCD4')
    .replaceAll(SOFT, '#5C616E')
    .replaceAll(ACC_BG, '#3A1A12');
}
