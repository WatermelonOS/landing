import type { CSSProperties, ReactNode } from "react";

const C = Math.cos(Math.PI / 6);
export const UNIT = 28;

export type Pt = [number, number];

export function iso(x: number, y: number, z = 0, s = UNIT): Pt {
  return [(x - y) * C * s, (x + y) * 0.5 * s - z * s];
}

export const pts = (list: Pt[]) => list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
export const at = (x: number, y: number, z = 0) => `translate(${iso(x, y, z).map((n) => n.toFixed(1)).join(" ")})`;

function rgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function shade(color: string, amount: number) {
  const [r, g, b] = rgb(color);
  const to = amount > 0 ? 255 : 0;
  const k = Math.abs(amount);
  const m = (v: number) => Math.round(v + (to - v) * k);
  return `rgb(${m(r)} ${m(g)} ${m(b)})`;
}

/** Shared SVG defs: the soft contact shadow every object sits on. */
export function IsoDefs() {
  return (
    <defs>
      <filter id="iso-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id="iso-softer" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  );
}

export function Shadow({ x, y, w, d, spread = 0.25, opacity = 0.14 }: { x: number; y: number; w: number; d: number; spread?: number; opacity?: number }) {
  const s = spread;
  return (
    <polygon
      className="iso-shadow"
      points={pts([iso(x - s + 0.3, y - s + 0.3), iso(x + w + s + 0.3, y - s + 0.3), iso(x + w + s + 0.3, y + d + s + 0.3), iso(x - s + 0.3, y + d + s + 0.3)])}
      opacity={opacity}
      filter="url(#iso-soft)"
    />
  );
}

/** Children are drawn in pixels on the top plane: +x runs along the box's x edge, +y along its y edge. */
export function Top({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  const [px, py] = iso(x, y, z);
  return <g transform={`matrix(${C} 0.5 ${-C} 0.5 ${px.toFixed(1)} ${py.toFixed(1)})`}>{children}</g>;
}

/** Children are drawn in pixels on the face that looks toward +y (front left): +x along the edge, +y downward. */
export function Front({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  const [px, py] = iso(x, y, z);
  return <g transform={`matrix(${C} 0.5 0 1 ${px.toFixed(1)} ${py.toFixed(1)})`}>{children}</g>;
}

/** Children are drawn on the face that looks toward +x (front right): +x runs along the y edge, +y downward. */
export function Side({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  const [px, py] = iso(x, y, z);
  return <g transform={`matrix(${-C} 0.5 0 1 ${px.toFixed(1)} ${py.toFixed(1)})`}>{children}</g>;
}

type BoxProps = {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  color?: string;
  line?: string;
  className?: string;
  style?: CSSProperties;
  top?: ReactNode;
  front?: ReactNode;
};

export function Box({ x, y, z = 0, w, d, h, color = "#ffffff", line = "rgb(10 10 11 / .14)", className, style, top, front }: BoxProps) {
  const T: Pt[] = [iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)];
  const L: Pt[] = [iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)];
  const R: Pt[] = [iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)];
  return (
    <g className={className} style={style}>
      <polygon points={pts(L)} fill={shade(color, -0.06)} stroke={line} strokeWidth={0.7} strokeLinejoin="round" />
      <polygon points={pts(R)} fill={shade(color, -0.16)} stroke={line} strokeWidth={0.7} strokeLinejoin="round" />
      <polygon points={pts(T)} fill={color} stroke={line} strokeWidth={0.7} strokeLinejoin="round" />
      {top && (
        <Top x={x} y={y} z={z + h}>
          {top}
        </Top>
      )}
      {front && (
        <Front x={x} y={y + d} z={z + h}>
          {front}
        </Front>
      )}
    </g>
  );
}

/** A translucent box split into back and front faces so contents can be drawn between them. */
export function glass({ x, y, z = 0, w, d, h, tint = "#4fb43a" }: { x: number; y: number; z?: number; w: number; d: number; h: number; tint?: string }) {
  const p = (a: number, b: number, c: number) => iso(a, b, c);
  const back: Pt[][] = [
    [p(x, y, z), p(x + w, y, z), p(x + w, y, z + h), p(x, y, z + h)],
    [p(x, y, z), p(x, y + d, z), p(x, y + d, z + h), p(x, y, z + h)],
  ];
  const front: Pt[][] = [
    [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)],
    [p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)],
    [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)],
  ];
  return {
    back: (
      <g className="iso-glass back">
        {back.map((f, i) => (
          <polygon key={i} points={pts(f)} fill={tint} fillOpacity={0.035} stroke={tint} strokeOpacity={0.28} strokeWidth={0.7} />
        ))}
      </g>
    ),
    front: (
      <g className="iso-glass front">
        {front.map((f, i) => (
          <polygon key={i} points={pts(f)} fill={tint} fillOpacity={i === 2 ? 0.07 : 0.045} stroke={tint} strokeOpacity={0.6} strokeWidth={0.9} strokeLinejoin="round" />
        ))}
      </g>
    ),
  };
}

export function Floor({ cols, rows, x = 0, y = 0 }: { cols: number; rows: number; x?: number; y?: number }) {
  const dots: Pt[] = [];
  for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) dots.push(iso(x + i, y + j, 0));
  return (
    <g className="iso-floor">
      {dots.map(([a, b], i) => (
        <circle key={i} cx={a.toFixed(1)} cy={b.toFixed(1)} r={0.8} />
      ))}
    </g>
  );
}

/** A floating mono label with a hairline leader down to the anchor point. */
export function Label({ at: p, children, tone = "paper", lift = 22, side = "center" }: { at: Pt; children: string; tone?: "ink" | "melon" | "mint" | "paper"; lift?: number; side?: "center" | "left" | "right" }) {
  const w = children.length * 5.5 + 16;
  const dx = side === "left" ? -w / 2 - 6 : side === "right" ? w / 2 + 6 : 0;
  return (
    <g className={`iso-tag ${tone}`} transform={`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`}>
      <circle r={1.8} />
      <line x1={0} y1={0} x2={dx} y2={-lift} />
      <rect x={dx - w / 2} y={-lift - 17} width={w} height={17} rx={8.5} />
      <text x={dx} y={-lift - 5.5} textAnchor="middle">
        {children}
      </text>
    </g>
  );
}

/** Text-like bars for UI details drawn on a face. */
export function Lines({ x, y, widths, gap = 6, h = 2.6, color = "rgb(10 10 11 / .14)" }: { x: number; y: number; widths: number[]; gap?: number; h?: number; color?: string }) {
  return (
    <g>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </g>
  );
}
