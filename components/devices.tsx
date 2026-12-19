"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo } from "./agent-logo";
import { Dock, I, Ico, Mine, Msg, PrCard, PrHead, Sidebar, type Run } from "./app-ui";
import { Mark } from "./marks";
import { PixelField } from "./pixel-field";

type Item = {
  at: number;
  from: "gh" | "wm";
  who: string;
  agent?: string;
  text: string;
  code?: string;
  verdict?: [string, "changes" | "approve"];
  run?: Run;
};

const LOOP = 15000;
const HOP = 1100;
const ITEMS: Item[] = [
  { at: 500, from: "gh", who: "priya", text: "Does this still work when the PR comes from a fork?" },
  { at: 2800, from: "wm", who: "nihal", text: "@hermes-gc can you check forks across the workspace?" },
  {
    at: 5800,
    from: "gh",
    who: "Hermes",
    agent: "hermes",
    text: "Two tests fail for forks: the clone step drops the head branch.",
    code: "worker/sandbox/clone.ts · L41",
    verdict: ["requested changes", "changes"],
    run: { tools: 5, took: "1m 12s", files: [["clone.ts", 2, 1]] },
  },
  { at: 8600, from: "wm", who: "nihal", text: "@openclaw-gc push the fix please" },
  {
    at: 11000,
    from: "gh",
    who: "OpenClaw",
    agent: "openclaw",
    text: "Pushed 3f9a2c1. 80 of 80 passing.",
    verdict: ["pushed 3f9a2c1", "approve"],
    run: { tools: 4, took: "2m 4s", files: [["clone.ts", 6, 3]] },
  },
];

/** Design sizes in px. The scene is drawn at these and scaled to fit. */
const LAPTOP_W = 960;
const PHONE_W = 268;
const WIDE_W = 1168;

function useClock() {
  const [t, setT] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(LOOP - 1500);
      return;
    }
    let visible = false;
    let last = performance.now();
    let acc = 0;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (visible && !document.hidden) {
        acc = (acc + dt) % LOOP;
        setT(Math.round(acc / 50) * 50);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);
  return { t, ref };
}

function useFit(ref: RefObject<HTMLDivElement | null>) {
  const [fit, setFit] = useState({ wide: true, ls: 1, ps: 1 });
  useLayoutEffect(() => {
    const el = ref.current!.parentElement!;
    const measure = () => {
      const cw = el.clientWidth;
      if (cw >= 760) {
        const s = Math.min(1, cw / WIDE_W);
        setFit({ wide: true, ls: s, ps: s });
      } else setFit({ wide: false, ls: cw / LAPTOP_W, ps: Math.min(1, cw / (PHONE_W + 40)) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return fit;
}

const shown = (i: Item, side: "gh" | "wm", t: number) => t >= (i.from === side ? i.at : i.at + HOP);

function Body({ text, mention }: { text: string; mention: string }) {
  const m = text.match(/^(@[\w-]+)(.*)$/);
  return m ? (
    <>
      <span className={mention}>{m[1]}</span>
      {m[2]}
    </>
  ) : (
    <>{text}</>
  );
}

type CheckState = "wait" | "running" | "pass" | "fail";

function checks(t: number): [string, CheckState, string][] {
  const early: CheckState = t < 3400 ? "wait" : t < 4400 ? "running" : "pass";
  const web: CheckState = t < 3400 ? "wait" : t < 5000 ? "running" : "pass";
  const worker: CheckState = t < 4200 ? "wait" : t < 5800 ? "running" : t < 9800 ? "fail" : t < 11000 ? "running" : "pass";
  const meta = (s: CheckState) => (s === "pass" ? "passed" : s === "fail" ? "2 failed" : s === "running" ? "running" : "queued");
  return [
    ["build", early, meta(early)],
    ["typecheck", early, meta(early)],
    ["test · web", web, meta(web)],
    ["test · worker", worker, meta(worker)],
  ];
}

const TERMINAL: [number, string, string?][] = [
  [3400, "Sandbox ready · Blaxel 2 CPU / 4 GB", "dim"],
  [3800, "~/ws $ git clone Git-Crew/pr-agent-clone"],
  [4100, "~/ws $ git clone Git-Crew/gitcrew-worker", "dim"],
  [4400, "~/ws $ pnpm -r test"],
  [5000, "✓ web     ui/composer.test.tsx (9)", "ok"],
  [5600, "✗ worker  sandbox/clone.test.ts (2 failed)", "err"],
  [9800, "~/ws $ git pull · 3f9a2c1"],
  [11000, "✓ re-run · 80 passed", "ok"],
];

function LaptopApp({ t }: { t: number }) {
  const items = ITEMS.filter((i) => shown(i, "wm", t));
  const worker = checks(t)[3][1];
  return (
    <div className="am am-laptop">
      <Sidebar onPr />
      <section className="am-stage">
        <div className="am-dither">
          <PixelField cell={3} />
        </div>
        <div className="am-prview on">
          <PrHead count={1 + items.length} checks={worker === "pass" ? "pass" : worker === "fail" ? "fail" : "run"} />
          <div className="am-thread">
            <PrCard />
            {items.map((i) =>
              i.who === "nihal" ? (
                <Mine key={i.at}>
                  <Body text={i.text} mention="am-mention" />
                </Mine>
              ) : (
                <Msg
                  key={i.at}
                  agent={i.agent ? byId(i.agent) : undefined}
                  who={i.who}
                  verdict={
                    i.verdict ? (
                      <span className={`am-verdict ${i.verdict[1]}`}>{i.verdict[0]}</span>
                    ) : (
                      <span className="am-verdict">
                        <Mark name="github" size={10} /> on GitHub
                      </span>
                    )
                  }
                  run={i.run}
                >
                  <Body text={i.text} mention="am-mention" />
                  {i.code && <code className="am-code">{i.code}</code>}
                </Msg>
              ),
            )}
          </div>
          <Dock agent={byId("hermes")} />
        </div>
      </section>
      <aside className="am-rp">
        <div className="am-rp-top">
          <span className="am-chip-static">#170</span>
          {worker === "pass" ? (
            <span className="am-ready">
              <i /> Ready to merge
            </span>
          ) : t >= 3400 ? (
            <span className="am-live">
              <i /> {t >= 9800 ? "OpenClaw" : "Hermes"} running
            </span>
          ) : (
            <span className="am-idle">Waiting for a mention</span>
          )}
        </div>
        <div className="am-rp-tabs">
          <span>All files</span>
          <span>
            Changes <i>5</i>
          </span>
          <span className="on">
            Checks <i>4</i>
          </span>
          <span>Review</span>
        </div>
        <div className="am-checks">
          {checks(t).map(([name, state, meta]) => (
            <div key={name} className={`am-check ${state}`}>
              <span className="am-check-ico" />
              <span className="am-check-name">{name}</span>
              <span className="am-check-meta">{meta}</span>
            </div>
          ))}
        </div>
        <div className="am-rp-tabs bottom">
          <span className="on">
            <Ico d={I.term} size={12} /> Terminal
          </span>
          <span>
            <Ico d={I.eye} size={12} /> Preview
          </span>
          <span>
            <Ico d={I.monitor} size={12} /> Computer
          </span>
        </div>
        <div className="am-term">
          {TERMINAL.filter(([time]) => t >= time).map(([time, line, kind]) => (
            <div key={time} className={kind ?? ""}>
              {line}
            </div>
          ))}
          {t < 3400 && <div className="dim">Sandbox sleeps until an agent is tagged.</div>}
          <div>
            <span className="ok">~/ws $</span> <span className="am-cursor" />
          </div>
        </div>
      </aside>
    </div>
  );
}

function Avatar({ i, size }: { i: Item; size: number }) {
  return i.agent ? (
    <AgentLogo agent={byId(i.agent)} size={size} />
  ) : (
    <span className={`dv-person p-${i.who}`} style={{ width: size, height: size, fontSize: size * 0.45 }}>
      {i.who[0].toUpperCase()}
    </span>
  );
}

function GitHubPhone({ t }: { t: number }) {
  return (
    <div className="ph">
      <div className="ph-status">
        <b>9:41</b>
        <span className="ph-island" />
        <span className="ph-icons">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="ph-nav">
        <span>‹</span>
        <span className="ph-repo">
          <Mark name="github" size={12} /> Git-Crew/pr-agent-clone
        </span>
        <span>···</span>
      </div>
      <div className="ph-title">
        Clone the whole workspace into the sandbox <span>#170</span>
      </div>
      <div className="ph-state">
        <span className="ph-open">Open</span>
        <small>nihal wants to merge 4 commits</small>
      </div>
      <div className="ph-tabs">
        <span className="on">Conversation</span>
        <span>Commits</span>
        <span>Checks</span>
      </div>
      <div className="ph-feed">
        {ITEMS.filter((i) => shown(i, "gh", t)).map((i) => (
          <div key={i.at} className="ph-item pop">
            <div className="ph-item-head">
              <Avatar i={i} size={18} />
              <b>{i.agent ? `${i.who.toLowerCase()}-gc` : i.who}</b>
              {i.agent && <span className="ph-bot">bot</span>}
              <small>now</small>
            </div>
            <p>
              <Body text={i.text} mention="dv-mention" />
            </p>
            {i.code && <code>{i.code}</code>}
            {i.from === "wm" && <span className="ph-via">via Watermelon</span>}
          </div>
        ))}
      </div>
      <div className="ph-input">Add a comment</div>
      <span className="ph-home" />
    </div>
  );
}

export function DevicesScene() {
  const { t, ref } = useClock();
  const fit = useFit(ref);
  const hop = ITEMS.find((i) => t >= i.at && t < i.at + HOP);
  const fading = t > LOOP - 700;
  const status = hop ? (hop.from === "wm" ? "Posting to GitHub" : "Pulling from GitHub") : "In sync";

  return (
    <div className="devices">
      <div
        ref={ref}
        className={`dv ${fit.wide ? "wide" : "stack"} ${fading ? "fading" : ""}`}
        style={{ "--ls": fit.ls, "--ps": fit.ps } as CSSProperties}
        role="img"
        aria-label="The Watermelon app on a laptop and the same pull request in GitHub on a phone, with every message showing up on both"
      >
        <div className="dv-fit laptop">
          <div className="dv-laptop">
            <div className="dv-lid">
              <span className="dv-cam" />
              <div className="dv-screen">
                <LaptopApp t={t} />
              </div>
            </div>
            <div className="dv-base">
              <span />
            </div>
          </div>
        </div>
        <div className="dv-fit phone">
          <div className="dv-phone">
            <GitHubPhone t={t} />
          </div>
        </div>
      </div>
      <div className={`dv-status ${hop ? "busy" : ""}`} aria-hidden>
        <img src="/brand/watermelon-64.png" alt="" width={16} height={16} />
        <span className={`dv-arrows ${hop?.from ?? ""}`}>
          <i />
          <i />
          <i />
        </span>
        <Mark name="github" size={15} />
        <span className="dv-status-tx">{status}</span>
      </div>
    </div>
  );
}
