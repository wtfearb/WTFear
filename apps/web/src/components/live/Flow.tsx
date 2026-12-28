import { FLOWS, type Flow as FlowData, type FlowId, ICONS } from '@/lib/content/flows';
import type React from 'react';

interface Box {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

const SIZE = {
  wide: { width: 960, pad: 26, title: 26, item: 19, line: 27, head: 104, gapX: 44, gapY: 40 },
  tall: { width: 360, pad: 14, title: 19, item: 15, line: 21, head: 42, gapX: 24, gapY: 42 },
} as const;

/** Places every step: columns side by side when wide, one under another when tall. */
function place(flow: FlowData, kind: 'wide' | 'tall') {
  const s = SIZE[kind];
  const cols = [...new Set(flow.nodes.map((n) => n.col))].map((c) =>
    flow.nodes.filter((n) => n.col === c)
  );
  const tallest = (ns: FlowData['nodes']) => Math.max(...ns.map((n) => n.items.length));
  const high = (items: number) => s.head + items * s.line + (items ? 10 : 0);
  const box = new Map<string, Box>();
  let height: number;
  if (kind === 'wide') {
    const w = (s.width - s.pad * 2 - s.gapX * (cols.length - 1)) / cols.length;
    const sum = (ns: FlowData['nodes']) =>
      ns.reduce((t, n) => t + high(n.items.length) + s.gapY, -s.gapY);
    const most = Math.max(...cols.map(sum));
    height = most + 76 + (flow.back ? 74 : 0);
    const middle = most / 2 + 38;
    cols.forEach((ns, i) => {
      let y = middle - sum(ns) / 2;
      for (const n of ns) {
        const h = high(n.items.length);
        box.set(n.id, { x: s.pad + i * (w + s.gapX), y, w, h });
        y += h + s.gapY;
      }
    });
  } else {
    const left = flow.back ? 40 : s.pad;
    let y: number = s.pad;
    for (const ns of cols) {
      const w = (s.width - left - s.pad - s.gapX * (ns.length - 1)) / ns.length;
      const h = high(tallest(ns));
      ns.forEach((n, i) => box.set(n.id, { x: left + i * (w + s.gapX), y, w, h }));
      y += h + s.gapY;
    }
    height = y - s.gapY + s.pad + (flow.back ? 36 : 0);
  }
  return { s, box, height };
}

/** How many steps come before each one, so the light arrives in order. */
function order(flow: FlowData): Map<string, number> {
  const depth = new Map(flow.nodes.map((n) => [n.id, 0]));
  for (let i = 0; i < flow.nodes.length; i++)
    for (const [a, b] of flow.links)
      depth.set(b, Math.max(depth.get(b) ?? 0, (depth.get(a) ?? 0) + 1));
  return depth;
}

function curve(a: Box, b: Box, kind: 'wide' | 'tall'): string {
  const beside = kind === 'wide' ? a.x === b.x : a.y === b.y;
  const down = kind === 'wide' ? beside : !beside;
  if (down) {
    const [x1, x2] = [a.x + a.w / 2, b.x + b.w / 2];
    const [y1, y2] = [a.y + a.h, b.y - 12];
    const m = (y1 + y2) / 2;
    return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
  }
  const [y1, y2] = [a.y + a.h / 2, b.y + b.h / 2];
  const [x1, x2] = [a.x + a.w, b.x - 12];
  const m = (x1 + x2) / 2;
  return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
}

function Drawing({ flow, kind }: { flow: FlowData; kind: 'wide' | 'tall' }): React.ReactElement {
  const { s, box, height } = place(flow, kind);
  const depth = order(flow);
  const last = Math.max(...depth.values());
  const at = (step: number) => ({ '--at': step }) as React.CSSProperties;
  const get = (id: string) => box.get(id) as Box;
  const steps = 2 * last + (flow.back ? 4 : 2);
  let loop: React.ReactNode = null;
  if (flow.back) {
    const [from, to, label] = flow.back;
    const [a, b] = [get(from), get(to)];
    const y = height - 34;
    const d =
      kind === 'wide'
        ? `M${a.x + a.w / 2} ${a.y + a.h}C${a.x + a.w / 2} ${y} ${a.x + a.w / 2} ${y} ${a.x + a.w / 2 - 60} ${y}L${b.x + b.w / 2 + 60} ${y}C${b.x + b.w / 2} ${y} ${b.x + b.w / 2} ${y} ${b.x + b.w / 2} ${b.y + b.h + 12}`
        : `M${a.x + 24} ${a.y + a.h}C${a.x + 24} ${a.y + a.h + 22} 16 ${a.y + a.h + 22} 16 ${a.y + a.h - 10}L16 ${b.y + b.h / 2 + 18}C16 ${b.y + b.h / 2} 18 ${b.y + b.h / 2} ${b.x - 12} ${b.y + b.h / 2}`;
    const wide = label.length * s.item * 0.56 + 30;
    const [lx, ly] =
      kind === 'wide' ? [(a.x + a.w / 2 + b.x + b.w / 2) / 2, y] : [s.width / 2 + 12, height - 24];
    loop = (
      <g>
        <path className="line" d={d} markerEnd="url(#flow-tip)" />
        <path className="pulse far" pathLength="100" d={d} style={at(2 * last + 1)} />
        <rect className="tab" x={lx - wide / 2} y={ly - 17} width={wide} height="34" rx="17" />
        <text className="name" x={lx} y={ly + s.item * 0.35} textAnchor="middle" fontSize={s.item}>
          {label}
        </text>
      </g>
    );
  }
  return (
    <svg
      className={`lv-flow-${kind}`}
      viewBox={`0 0 ${s.width} ${height}`}
      style={{ '--steps': steps } as React.CSSProperties}
      aria-hidden="true"
    >
      {flow.links.map(([a, b]) => {
        const d = curve(get(a), get(b), kind);
        return (
          <g key={a + b}>
            <path className="line" d={d} markerEnd="url(#flow-tip)" />
            <path
              className="pulse"
              pathLength="100"
              d={d}
              style={at(2 * (depth.get(a) ?? 0) + 1)}
            />
          </g>
        );
      })}
      {loop}
      {flow.nodes.map((n) => {
        const b = get(n.id);
        const pad = kind === 'wide' ? 18 : 13;
        const icon = kind === 'wide' ? 34 : b.w < 110 ? 0 : 22;
        const room = b.w - pad * 2 - (kind === 'wide' ? 0 : icon);
        const size = Math.min(s.title, room / (n.title.length * 0.56));
        return (
          <g key={n.id} className="node" data-tone={n.tone} style={at(2 * (depth.get(n.id) ?? 0))}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={kind === 'wide' ? 20 : 15} />
            {icon ? (
              <svg
                x={kind === 'wide' ? b.x + pad : b.x + b.w - pad - icon + 4}
                y={b.y + (kind === 'wide' ? 18 : 11)}
                width={icon}
                height={icon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={ICONS[n.icon]} />
              </svg>
            ) : null}
            <text
              className="name"
              x={b.x + pad}
              y={b.y + (kind === 'wide' ? 83 : 27)}
              fontSize={size}
            >
              {n.title}
            </text>
            {n.items.map((t, i) => (
              <text
                key={t}
                className="item"
                x={b.x + pad}
                y={b.y + s.head + s.line * (i + 0.6)}
                fontSize={Math.min(s.item, (b.w - pad * 2) / (t.length * 0.52))}
              >
                {t}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** A looping diagram. Light runs along the lines in order; with reduced motion it stands still. */
export function Flow({ id }: { id: FlowId }): React.ReactElement {
  const flow = FLOWS[id];
  return (
    <div className="lv-flow" role="img" aria-label={flow.alt}>
      <Drawing flow={flow} kind="wide" />
      <Drawing flow={flow} kind="tall" />
    </div>
  );
}
