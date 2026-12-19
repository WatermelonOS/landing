import type { CSSProperties } from "react";
import { Box, Floor, IsoDefs, Label, Lines, Shadow, iso } from "./iso";

const STATUS = { open: "#2da44e", review: "#e7a92f", stale: "#ff4d5f" } as const;

function PrSheet({ status, title }: { status: keyof typeof STATUS; title: number }) {
  return (
    <g>
      <circle cx={9} cy={9} r={4} fill="#ffd2b0" stroke="rgb(10 10 11 / .12)" strokeWidth={0.5} />
      <Lines x={17} y={6.5} widths={[title, title * 0.6]} gap={5.5} />
      <rect x={6} y={38} width={20} height={6} rx={3} fill={STATUS[status]} opacity={0.9} />
      <rect x={29} y={38} width={12} height={6} rx={3} fill="rgb(10 10 11 / .08)" />
    </g>
  );
}

const REPOS = [
  { x: 0, y: 1.2, n: 7, repo: "pr-agent-clone", open: "42 open", tone: "paper" as const, status: "review" as const },
  { x: 4.2, y: 1.2, n: 11, repo: "gitcrew-worker", open: "67 open", tone: "melon" as const, status: "stale" as const },
  { x: 8.4, y: 1.2, n: 4, repo: "docs", open: "19 open", tone: "paper" as const, status: "open" as const },
];

export function PileUpScene() {
  let k = 0;
  return (
    <svg className="iso pile" viewBox="-130 -45 420 280" role="img" aria-label="Pull requests piling up in three separate repositories">
      <IsoDefs />
      <Floor cols={13} rows={6} x={-1} y={0} />
      {REPOS.map((r) => {
        const top = 0.3 + r.n * 0.2;
        return (
          <g key={r.repo}>
            <Shadow x={r.x} y={r.y} w={3.2} d={3.2} />
            <Box
              x={r.x}
              y={r.y}
              w={3.2}
              d={3.2}
              h={0.3}
              color="#f3f1ea"
              front={
                <text x={6} y={6.6} fontSize={5.6} fontFamily="var(--font-mono)" fill="rgb(10 10 11 / .5)">
                  {r.repo}
                </text>
              }
            />
            {Array.from({ length: r.n }, (_, i) => {
              const last = i === r.n - 1;
              const j = k++;
              const wob = ((i * 7) % 3) * 0.04;
              return (
                <g key={i} className="drop" style={{ "--i": j } as CSSProperties}>
                  <Box x={r.x + 0.4 + wob} y={r.y + 0.6 - wob} z={0.3 + i * 0.2} w={2.4} d={2.0} h={0.1} color="#ffffff" top={last ? <PrSheet status={r.status} title={34} /> : undefined} />
                </g>
              );
            })}
            <g className="drop late" style={{ "--i": k + 3 } as CSSProperties}>
              <Label at={iso(r.x + 2.8, r.y + 0.6, top)} tone={r.tone} lift={18} side="right">
                {r.open}
              </Label>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

const TRAYS = [
  { role: "frontend", repo: "pr-agent-clone", tint: "#ffd9dd", ink: "#c4283a", from: [-150, -60] },
  { role: "worker", repo: "gitcrew-worker", tint: "#dcf2cf", ink: "#2f7a1f", from: [170, -30] },
  { role: "infra", repo: "gitcrew-sandbox", tint: "#e6e1ff", ink: "#5b46d6", from: [-120, 100] },
];

function Tree({ ink }: { ink: string }) {
  return (
    <g>
      <rect x={8} y={8} width={5} height={5} rx={1.2} fill={ink} opacity={0.85} />
      <Lines x={17} y={9} widths={[46, 30, 38]} gap={9} h={3} color="rgb(10 10 11 / .16)" />
      <Lines x={24} y={18} widths={[22, 28]} gap={9} h={3} color="rgb(10 10 11 / .1)" />
    </g>
  );
}

export function MergeScene() {
  const X = 1.6;
  const Y = 1.6;
  const W = 4.6;
  const H = 0.5;
  const GAP = 0.2;
  const BASE = 0.22;
  const M = 1;
  const plate = (W + 2 * M) * 28;
  return (
    <svg className="iso merge" viewBox="-200 -100 400 310" role="img" aria-label="Three repositories settling into one workspace">
      <IsoDefs />
      <Floor cols={9} rows={9} x={-0.5} y={-0.5} />
      <Shadow x={X - M} y={Y - M} w={W + 2 * M} d={W + 2 * M} opacity={0.12} />
      <g className="plate">
        <Box
          x={X - M}
          y={Y - M}
          w={W + 2 * M}
          d={W + 2 * M}
          h={BASE}
          color="#f6f4ee"
          top={
            <g>
              <image href="/brand/watermelon-64.png" x={10} y={plate - 22} width={14} height={14} />
              <text x={29} y={plate - 11.5} fontSize={8} fontWeight={650} fill="rgb(10 10 11 / .7)" fontFamily="var(--font-sans)">
                Watermelon workspace
              </text>
            </g>
          }
        />
      </g>
      {[...TRAYS].reverse().map((t, r) => {
        const z = BASE + r * (H + GAP) + 0.12;
        const isTop = r === TRAYS.length - 1;
        return (
          <g key={t.role} className="fly" style={{ "--fx": `${t.from[0]}px`, "--fy": `${t.from[1]}px`, "--i": r } as CSSProperties}>
            <Box
              x={X}
              y={Y}
              z={z}
              w={W}
              d={W}
              h={H}
              color={t.tint}
              line="rgb(10 10 11 / .12)"
              top={isTop ? <Tree ink={t.ink} /> : undefined}
              front={
                <g>
                  <rect x={6} y={3.2} width={t.role.length * 4.6 + 8} height={8} rx={4} fill="#fff" opacity={0.75} />
                  <text x={10} y={9.2} fontSize={6} fontWeight={600} fill={t.ink} fontFamily="var(--font-mono)">
                    {t.role}
                  </text>
                  <text x={t.role.length * 4.6 + 20} y={9.2} fontSize={6} fill="rgb(10 10 11 / .5)" fontFamily="var(--font-mono)">
                    {t.repo}
                  </text>
                </g>
              }
            />
          </g>
        );
      })}
      <g className="crown">
        <Label at={iso(X + 0.4, Y + 0.4, BASE + 3 * (H + GAP) + 0.1)} tone="ink" lift={26} side="left">
          3 repos · 2 orgs · one review
        </Label>
      </g>
    </svg>
  );
}
