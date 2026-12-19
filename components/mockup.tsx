"use client";

import { useEffect, useRef, useState } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo } from "./agent-logo";
import { Dock, I, Ico, Mine, Msg, PrCard, PrHead, Sidebar } from "./app-ui";
import { Mark } from "./marks";
import { PixelField } from "./pixel-field";

const LOOP = 17000;
const ASK = "@hermes-gc review #170 and run the tests across the workspace";
const T = {
  type: 900,
  send: 3300,
  pr: 3500,
  eyes: 3900,
  sandbox: 4100,
  ready: 4900,
  cloned: 6200,
  tests: 6400,
  tested: 9400,
  review: 9900,
  claw: 11200,
  fixed: 12300,
  toast: 12600,
  end: 16200,
};
const TESTS = 80;
const TERMINAL: [number, string, string?][] = [
  [4300, "Sandbox ready · Blaxel 2 CPU / 4 GB · keys via proxy", "dim"],
  [4900, "~/ws $ git clone Git-Crew/pr-agent-clone -b FirePheonix/ws-clone"],
  [5300, "~/ws $ git clone Git-Crew/gitcrew-worker", "dim"],
  [5700, "~/ws $ git clone Git-Crew/gitcrew-sandbox", "dim"],
  [6400, "~/ws $ pnpm -r test"],
  [6900, "✓ web     ui/workspace-switcher.test.tsx (12)", "ok"],
  [7400, "✓ web     ui/composer.test.tsx (9)", "ok"],
  [7900, "✓ worker  queue/retry.test.ts (18)", "ok"],
  [8400, "✗ worker  sandbox/clone.test.ts (2 failed)", "err"],
  [8900, "✓ sandbox egress/proxy.test.ts (21)", "ok"],
  [9400, "78 passed · 2 failed · 41.8s"],
  [12300, "✓ re-run after 3f9a2c1 · 80 passed", "ok"],
];

const CHECKS = ["build", "typecheck", "test · web", "test · worker"];
const hermes = byId("hermes");
const claw = byId("openclaw");
const clamp = (v: number) => Math.max(0, Math.min(1, v));

function useClock() {
  const [t, setT] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(T.toast + 400);
      return;
    }
    let visible = true;
    let last = performance.now();
    let acc = 0;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.02 });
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

export function Mockup() {
  const { t, ref } = useClock();
  const at = (k: keyof typeof T) => t >= T[k];
  const onPr = at("pr");
  const typed = typedAt(t);
  const tests = Math.round(clamp((t - T.tests) / (T.tested - T.tests)) * TESTS);
  const fading = t > T.end;
  const checkState = (n: number) => {
    if (at("fixed")) return "pass";
    if (!at("tests")) return at("sandbox") ? (n < 2 ? "running" : "wait") : "wait";
    if (n === 3) return at("tested") ? "fail" : "running";
    return t > T.tests + (n + 1) * 700 ? "pass" : "running";
  };

  return (
    <div ref={ref} className={`am ${fading ? "fading" : ""}`} role="img" aria-label="Animated preview of the Watermelon desktop app reviewing a pull request">
      <Sidebar onPr={onPr} />

      <section className="am-stage">
        <div className="am-dither">
          <PixelField cell={3} />
        </div>
        <div className={`am-home ${onPr ? "gone" : ""}`}>
          <div className="am-home-center">
            <div className="am-crew">
              {["hermes", "openclaw", "antislop", "grokbot"].map((id, n) => (
                <AgentLogo key={id} agent={byId(id)} size={n === 0 ? 38 : 30} />
              ))}
            </div>
            <h3>What should the crew look at?</h3>
            <p className="am-home-sub">Hermes · deep reviewer with repo memory</p>
            <div className={`am-composer big ${typed ? "typing" : ""}`}>
              <div className="am-field">
                {typed ? (
                  <>
                    <span className="am-mention">{typed.slice(0, 10)}</span>
                    {typed.slice(10)}
                  </>
                ) : (
                  <span className="am-ph">Ask about a PR, triage the queue, or review a branch… @ to mention, / for commands</span>
                )}
                {!at("send") && <span className="am-caret" />}
              </div>
              <div className="am-bar">
                <span className="am-chip">
                  <Ico d={I.eye} size={12} /> Review
                </span>
                <span className="am-chip">
                  <AgentLogo agent={hermes} size={14} /> Hermes <em>Claude Opus</em>
                </span>
                <span className="am-chip">
                  <Ico d={I.cpu} size={12} /> 2 CPU · 4 GB
                </span>
                <span className="grow" />
                <Ico d={I.clip} size={13} />
                <span className={`am-send ${typed.length > 12 ? "hot" : ""}`}>
                  <Ico d={I.up} size={13} />
                </span>
              </div>
            </div>
            <div className="am-below">
              <span>
                <Mark name="github" size={11} /> Git-Crew/pr-agent-clone
              </span>
              <span>
                <Ico d={I.lock} size={11} /> Comment only
              </span>
            </div>
          </div>
        </div>

        <div className={`am-prview ${onPr ? "on" : ""}`}>
          <PrHead count={at("claw") ? 4 : at("review") ? 3 : 2} checks={at("fixed") ? "pass" : at("tested") ? "fail" : "run"} />
          <div className="am-thread">
            <PrCard />

            <Mine>
              <span className="am-mention">@hermes-gc</span> review #170 and run the tests across the workspace
              {at("eyes") && <span className="am-react pop">👀 1</span>}
            </Mine>

            {at("review") && (
              <Msg agent={hermes} verdict={<span className="am-verdict changes">requested changes</span>} run={{ tools: 7, took: "1m 12s", files: [["clone.ts", 2, 1]] }}>
                Ran 80 tests across 3 repos. Two fail in the worker: the clone step drops the branch for forks.
                <div className="am-diff">
                  <div className="am-diff-h">worker/sandbox/clone.ts</div>
                  <div className="d">- git clone --depth 1 {"${repo.url}"}</div>
                  <div className="a">+ git clone --depth 1 -b {"${pr.head.ref}"} {"${pr.head.repo.url}"}</div>
                </div>
              </Msg>
            )}

            {at("claw") && (
              <Msg
                agent={claw}
                verdict={at("fixed") ? <span className="am-verdict approve">pushed 3f9a2c1</span> : undefined}
                run={at("fixed") ? { tools: 4, took: "48s", files: [["clone.ts", 6, 3]] } : undefined}
              >
                {at("fixed") ? "Fixed the fork branch and re-ran the suite. 80 of 80 passing." : "Applying Hermes's suggestion and re-running the failing tests…"}
              </Msg>
            )}
          </div>
          <Dock agent={hermes} />
        </div>
      </section>

      <aside className="am-rp">
        <div className="am-rp-top">
          <span className="am-chip-static">#170</span>
          {at("fixed") ? (
            <span className="am-ready">
              <i /> Ready to merge
            </span>
          ) : at("sandbox") ? (
            <span className="am-live">
              <i /> Hermes running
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
          {CHECKS.map((c, n) => {
            const s = checkState(n);
            return (
              <div key={c} className={`am-check ${s}`}>
                <span className="am-check-ico" />
                <span className="am-check-name">{c}</span>
                <span className="am-check-meta">{s === "pass" ? "passed" : s === "fail" ? "2 failed" : s === "running" ? (n === 3 && at("tests") ? `${tests}/${TESTS}` : "running") : "queued"}</span>
              </div>
            );
          })}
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
          <span className="grow" />
          {at("sandbox") && !at("fixed") && (
            <span className="am-live sm">
              <i /> live
            </span>
          )}
        </div>
        <div className="am-term">
          {TERMINAL.filter(([time]) => t >= time).map(([time, line, kind]) => (
            <div key={time} className={kind ?? ""}>
              {line}
            </div>
          ))}
          {!at("sandbox") && <div className="dim">Sandbox sleeps until an agent is tagged.</div>}
          <div>
            <span className="ok">~/ws $</span> <span className="am-cursor" />
          </div>
        </div>
      </aside>

      {at("toast") && !fading && (
        <div className="am-toast pop">
          <Mark name="github" size={13} />
          <span>
            Review posted to <b>Git-Crew/pr-agent-clone#170</b>
          </span>
        </div>
      )}
    </div>
  );
}

function typedAt(t: number) {
  if (t >= T.send || t < T.type) return "";
  return ASK.slice(0, Math.floor(clamp((t - T.type) / (T.send - T.type - 400)) * ASK.length));
}
