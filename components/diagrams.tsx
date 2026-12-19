import type { ReactNode } from "react";
import { Box, IsoDefs, Label, Shadow, iso, type Pt } from "./iso";

export function Note({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="post-note">
      {title && <strong>{title}</strong>}
      <div>{children}</div>
    </aside>
  );
}

export type FlowStep = {
  from: number;
  to: number;
  /** Short, shown on the arrow. */
  label: string;
  /** Longer explanation, shown in the numbered list under the diagram. */
  note?: string;
  tone?: "ink" | "melon" | "mint";
};

const COL = 150;
const TOP = 52;
const ROW = 46;

/**
 * Sequence diagram: actors across the top, one arrow per step. The numbered list under it is
 * the text alternative and the longer explanation, so the diagram never carries meaning alone.
 */
export function Flow({ title, actors, steps }: { title: string; actors: string[]; steps: FlowStep[] }) {
  const W = actors.length * COL;
  const H = TOP + steps.length * ROW + 18;
  const cx = (i: number) => COL / 2 + i * COL;
  return (
    <figure className="flow">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}. ${steps.length} steps, described in the list below.`}>
        <defs>
          {(["ink", "melon", "mint"] as const).map((t) => (
            <marker key={t} id={`flow-arrow-${t}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1 1.5 9 5 1 8.5z" className={`flow-head ${t}`} />
            </marker>
          ))}
        </defs>
        {actors.map((a, i) => (
          <g key={a}>
            <line className="flow-life" x1={cx(i)} y1={34} x2={cx(i)} y2={H - 8} />
            <rect className="flow-actor" x={cx(i) - 60} y={4} width={120} height={28} rx={9} />
            <text className="flow-actor-name" x={cx(i)} y={22} textAnchor="middle">
              {a}
            </text>
          </g>
        ))}
        {steps.map((s, i) => {
          const y = TOP + i * ROW + 14;
          const tone = s.tone ?? "ink";
          const x1 = cx(s.from);
          const x2 = cx(s.to);
          const self = s.from === s.to;
          return (
            <g key={i} className={`flow-step ${tone}`} tabIndex={0} style={{ ["--i" as string]: i }}>
              {self ? (
                <path className="flow-line" d={`M${x1} ${y - 8} h26 v16 h-26`} markerEnd={`url(#flow-arrow-${tone})`} fill="none" />
              ) : (
                <line className="flow-line" x1={x1} y1={y} x2={x2 + (x2 > x1 ? -2 : 2)} y2={y} markerEnd={`url(#flow-arrow-${tone})`} />
              )}
              <circle className="flow-dot" cx={x1} cy={y} r={9} />
              <text className="flow-n" x={x1} y={y + 3.5} textAnchor="middle">
                {i + 1}
              </text>
              <text className="flow-label" x={self ? x1 + 34 : (x1 + x2) / 2} y={self ? y + 4 : y - 8} textAnchor={self ? "start" : "middle"}>
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="flow-list">
        {steps.map((s, i) => (
          <li key={i}>
            <strong>
              {actors[s.from]}
              {s.from === s.to ? "" : ` → ${actors[s.to]}`}:
            </strong>{" "}
            {s.note ?? s.label}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export type Block = {
  x: number;
  y: number;
  w?: number;
  d?: number;
  h?: number;
  z?: number;
  color?: string;
  label?: string;
  tone?: "ink" | "melon" | "mint" | "paper";
};

/** Isometric scene on the site's own primitives. Blocks are drawn back to front. */
export function IsoScene({
  title,
  blocks,
  links = [],
  viewBox = "-150 -70 420 290",
  caption,
}: {
  title: string;
  blocks: Block[];
  /** Pairs of block indexes joined by a dashed ground line. */
  links?: [number, number][];
  viewBox?: string;
  caption?: string;
}) {
  const centre = (b: Block): Pt => iso(b.x + (b.w ?? 2) / 2, b.y + (b.d ?? 2) / 2, b.z ?? 0);
  const order = blocks.map((b, i) => ({ b, i })).sort((p, q) => p.b.x + p.b.y - (q.b.x + q.b.y));
  return (
    <figure className="iso-fig">
      <svg className="iso" viewBox={viewBox} role="img" aria-label={`${title}. ${blocks.filter((b) => b.label).map((b) => b.label).join(", ")}.`}>
        <IsoDefs />
        {links.map(([a, b], i) => {
          const [x1, y1] = centre(blocks[a]!);
          const [x2, y2] = centre(blocks[b]!);
          return <line key={i} className="iso-link" x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
        {order.map(({ b, i }) => (
          <g key={i} className="iso-float" style={{ ["--i" as string]: i }}>
            <Shadow x={b.x} y={b.y} w={b.w ?? 2} d={b.d ?? 2} />
            <Box x={b.x} y={b.y} z={b.z} w={b.w ?? 2} d={b.d ?? 2} h={b.h ?? 0.8} color={b.color ?? "#ffffff"} />
            {b.label && (
              <Label at={iso(b.x + (b.w ?? 2) / 2, b.y + (b.d ?? 2) / 2, (b.z ?? 0) + (b.h ?? 0.8))} tone={b.tone ?? "paper"}>
                {b.label}
              </Label>
            )}
          </g>
        ))}
      </svg>
      <figcaption>{caption ?? title}</figcaption>
    </figure>
  );
}
