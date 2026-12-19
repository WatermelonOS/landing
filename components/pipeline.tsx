"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { byId } from "@/lib/crew";
import { Box, Floor, IsoDefs, Label, Lines, Shadow, at, glass, iso } from "./iso";
import { Mark } from "./marks";
import { AgentLogo } from "./agent-logo";

const STEPS = [
  {
    k: "Tag",
    h: "Mention an agent on any PR",
    p: "Write @hermes-gc in Watermelon or straight on GitHub. There is no router guessing what you meant: an agent only wakes up when you tag it.",
  },
  {
    k: "Sandbox",
    h: "A sandbox clones the whole workspace",
    p: "A fresh microVM checks out every repo in the workspace at the right branch, built from your own Docker image if you have one so it matches CI. Your API keys are added by a proxy and never enter the machine.",
  },
  {
    k: "Execute",
    h: "It actually runs your code",
    p: "Install, build, unit and end-to-end tests. For UI changes the agent drives a real browser on a virtual screen and clicks through the flow. Logs stream into the app while you do something else.",
  },
  {
    k: "Review",
    h: "A finished review lands on GitHub",
    p: "Not a skim of the diff. Every comment points at a failing test, a log line or a screenshot, with suggestion blocks and, if you asked, a fix commit on the branch.",
  },
];

const hermes = byId("hermes");

const TRAY_TINTS = [
  ["#e6e1ff", "infra"],
  ["#dcf2cf", "worker"],
  ["#ffd9dd", "frontend"],
];

function Scene({ step }: { step: number }) {
  const g = glass({ x: 3.6, y: 1.2, w: 5.2, d: 5.2, h: 3.4, tint: "#3f9f2a" });
  const on = (n: number) => (step >= n ? "on" : "");
  const [hx, hy] = iso(6.2, 3.8, 3.4);
  return (
    <svg className="iso pipe" viewBox="-212 -125 540 390" role="img" aria-label={`Step ${step + 1} of 4: ${STEPS[step].h}`}>
      <IsoDefs />
      <Floor cols={14} rows={10} x={-1} y={-1} />

      <g className={`pp-pr ${on(0)}`}>
        <Shadow x={0} y={2.6} w={2.6} d={2.2} />
        <Box x={0} y={2.6} w={2.6} d={2.2} h={0.14} color="#ffffff" top={<PrTop />} />
        <g transform={at(1.3, 3.7, 1.4)} className="pp-bubble">
          <rect x={-44} y={-12} width={88} height={20} rx={10} />
          <text x={0} y={2} textAnchor="middle">
            @hermes-gc review
          </text>
        </g>
        <path className="pp-flow" d={`M${iso(2.6, 3.7, 0.1).join(" ")} L${iso(3.6, 3.7, 0.1).join(" ")}`} />
      </g>

      <g className={`pp-docker ${on(1)}`}>
        <Shadow x={0.6} y={6.4} w={1.9} d={1.9} />
        <Box
          x={0.6}
          y={6.4}
          w={1.9}
          d={1.9}
          h={0.55}
          color="#eaf3ff"
          top={
            <g transform="translate(15 13) scale(1.1)">
              <Mark name="docker" size={22} color="#1d63ed" />
            </g>
          }
        />
        <Label at={iso(1.55, 8.3, 0.3)} tone="paper" lift={-30} side="right">
          your Docker image
        </Label>
        <path className="pp-flow" d={`M${iso(2.5, 7.3, 0.2).join(" ")} L${iso(3.6, 6.4, 0.2).join(" ")}`} />
      </g>

      <Shadow x={3.6} y={1.2} w={5.2} d={5.2} opacity={0.1} />
      {g.back}
      <g className={`pp-box ${on(1)}`}>
        <Box x={3.8} y={1.4} w={4.8} d={4.8} h={0.08} color="#f3faef" line="rgb(63 159 42 / .25)" />
        {TRAY_TINTS.map(([color, name], n) => (
          <g key={name} className="pp-repo" style={{ "--i": n } as CSSProperties}>
            <Box
              x={4.3}
              y={3.4}
              z={0.08 + n * 0.5}
              w={2.4}
              d={2.4}
              h={0.38}
              color={color}
              line="rgb(10 10 11 / .12)"
              front={
                <text x={5} y={7.5} fontSize={5} fontWeight={600} fill="rgb(10 10 11 / .55)" fontFamily="var(--font-mono)">
                  {name}
                </text>
              }
            />
          </g>
        ))}
        <g className="pp-monitor">
          <Box x={7.3} y={2.3} z={0.08} w={0.5} d={0.4} h={0.9} color="#d9d9d6" />
          <Box x={6.3} y={2.0} z={0.9} w={2.3} d={0.14} h={1.6} color="#1b1b1a" line="rgb(0 0 0 / .4)" front={<Browser />} />
        </g>
      </g>
      <g className={`pp-run ${on(2)}`}>
        {[
          [4.6, 3.5, "ok"],
          [6.3, 3.6, "ok"],
          [4.6, 5.4, "bad"],
          [6.4, 5.5, "ok"],
        ].map(([x, y, k], n) => (
          <g key={n} className={`pp-check ${k}`} style={{ "--i": n } as CSSProperties} transform={at(x as number, y as number, 1.75)}>
            <circle r={6} />
            <path d={k === "ok" ? "m-2.4 0 1.7 1.7 3.4-3.6" : "m-2-2 4 4m0-4-4 4"} />
          </g>
        ))}
      </g>
      {g.front}
      <g className={`pp-agent ${on(1)}`} transform={`translate(${(hx - 14).toFixed(1)} ${(hy - 38).toFixed(1)})`}>
        <foreignObject width="28" height="28">
          <AgentLogo agent={hermes} size={28} />
        </foreignObject>
      </g>
      <g className={`pp-label ${on(1)}`}>
        <Label at={iso(3.6, 1.2, 3.4)} tone="mint" lift={16} side="left">
          sandbox · 2 CPU / 4 GB
        </Label>
      </g>

      <g className={`pp-proxy ${on(1)}`}>
        <Shadow x={6.6} y={8.2} w={1.4} d={1.4} />
        <Box
          x={6.6}
          y={8.2}
          w={1.4}
          d={1.4}
          h={0.55}
          color="#202022"
          line="rgb(255 255 255 / .08)"
          top={
            <g transform="translate(11 11)" fill="none" stroke="#f5c451" strokeWidth={2.2} strokeLinecap="round">
              <circle cx={6} cy={6} r={4.2} />
              <path d="M9.2 9.2 17 17M14 14l2.5-2.5" />
            </g>
          }
        />
        <Label at={iso(8, 9.6, 0.25)} tone="ink" lift={-28} side="right">
          your keys · added at the proxy
        </Label>
        <path className="pp-wire" d={`M${iso(7.3, 8.2, 0.3).join(" ")} L${iso(7.3, 6.4, 0.3).join(" ")}`} />
        <circle className="pp-key" r={2.4}>
          <animateMotion dur="1.4s" repeatCount="indefinite" path={`M${iso(7.3, 8.2, 0.3).join(" ")} L${iso(7.3, 6.4, 0.3).join(" ")}`} />
        </circle>
      </g>

      <g className={`pp-gh ${on(3)}`}>
        <Shadow x={10.6} y={0.2} w={2.4} d={2.4} />
        <Box
          x={10.6}
          y={0.2}
          w={2.4}
          d={2.4}
          h={0.7}
          color="#18181b"
          line="rgb(255 255 255 / .1)"
          top={
            <g transform="translate(20 20)">
              <Mark name="github" size={28} color="#ffffff" />
            </g>
          }
        />
        <path className="pp-arc" d={`M${iso(8.8, 2.6, 3.4).join(" ")} Q ${iso(10.6, 1.2, 5.6).join(" ")} ${iso(11.8, 1.4, 1.1).join(" ")}`} />
        <Label at={iso(11.8, 1.4, 1.6)} tone="melon" lift={30} side="left">
          review posted
        </Label>
      </g>
    </svg>
  );
}

function PrTop() {
  return (
    <g>
      <circle cx={9} cy={9} r={4} fill="#ffd2b0" />
      <Lines x={17} y={6.5} widths={[36, 22]} gap={5.5} />
      <rect x={6} y={44} width={22} height={6} rx={3} fill="#2da44e" />
      <text x={34} y={49.5} fontSize={5.5} fontFamily="var(--font-mono)" fill="rgb(10 10 11 / .45)">
        #170
      </text>
    </g>
  );
}

function Browser() {
  return (
    <g>
      <rect x={3} y={3} width={58} height={38} rx={2} fill="#f6f6f3" />
      <rect x={3} y={3} width={58} height={5} rx={2} fill="#e3e3df" />
      <circle cx={6} cy={5.5} r={0.9} fill="#ff5f57" />
      <circle cx={9} cy={5.5} r={0.9} fill="#febc2e" />
      <Lines x={7} y={12} widths={[30, 20]} gap={5} h={2.2} color="rgb(10 10 11 / .18)" />
      <rect x={7} y={25} width={22} height={7} rx={3.5} fill="#ff4d5f" className="pp-btn" />
      <path className="pp-pointer" d="M0 0 6 3.4 3.2 4 2 6.8z" fill="#0a0a0b" stroke="#fff" strokeWidth={0.6} transform="translate(24 30)" />
    </g>
  );
}

export function Pipeline() {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="pipeline">
      <div className="pipe-stage">
        <div className="pipe-card">
          <div className="pipe-top">
            <span className="mono-label">
              Step {step + 1} / 4 · {STEPS[step].k}
            </span>
            <span className="pipe-bar">
              <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </span>
          </div>
          <Scene step={step} />
          <div className="pipe-legend">
            <span>
              <Mark name="blaxel" size={12} /> Blaxel microVM
            </span>
            <span>
              <Mark name="github" size={12} /> GitHub is the record
            </span>
          </div>
        </div>
      </div>
      <ol className="pipe-steps">
        {STEPS.map((s, n) => (
          <li
            key={s.k}
            data-step={n}
            ref={(el) => {
              refs.current[n] = el;
            }}
            className={n === step ? "on" : n < step ? "past" : ""}
          >
            <span className="pipe-n">{String(n + 1).padStart(2, "0")}</span>
            <h3>{s.h}</h3>
            <p>{s.p}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
