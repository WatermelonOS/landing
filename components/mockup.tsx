"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo, Logo } from "./agent-logo";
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
  [4900, "~/ws $ git clone Git-Crew/pr-agent-clone -b nihal/ws-clone"],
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

const SIDE = [
  { repo: "pr-agent-clone", role: "frontend", count: 50, prs: [
    { n: 170, title: "nihal/ws-clone", add: 315, del: 34, at: "2h", agents: ["hermes", "openclaw"] },
    { n: 169, title: "priya/retry-result-cache", add: 295, del: 75, at: "8h", agents: ["antislop"] },
    { n: 168, title: "priya/usage-popover", add: 276, del: 117, at: "11h", agents: ["ponytail"] },
  ] },
  { repo: "gitcrew-worker", role: "worker", count: 52, prs: [
    { n: 241, title: "priya/mention-agents", add: 227, del: 27, at: "2h", agents: ["grokbot"] },
    { n: 240, title: "arjun/fix-flaky-run-lifecycle", add: 207, del: 68, at: "9h", agents: ["hermes"] },
  ] },
  { repo: "gitcrew-sandbox", role: "infra", count: 9, prs: [{ n: 23, title: "arjun/pin-base-image", add: 12, del: 4, at: "1d", agents: ["plainwords"] }] },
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

const PrIcon = ({ color = "#5fc07e", size = 13 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color} aria-hidden>
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
  </svg>
);

const Ico = ({ d, size = 13 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const I = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  bot: "M12 3v3M5 9h14v10H5zM9 14h.01M15 14h.01",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z",
  file: "M14 3H6v18h12V7zM14 3v4h4",
  term: "M4 17l6-5-6-5M12 19h8",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  chev: "m6 9 6 6 6-6",
  up: "M12 19V5M5 12l7-7 7 7",
  clip: "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7",
  cpu: "M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3",
  lock: "M6 11h12v10H6zM9 11V8a3 3 0 0 1 6 0v3",
  branch: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9",
};

function Msg({ agent, who, verdict, children }: { agent?: ReturnType<typeof byId>; who?: string; verdict?: ReactNode; children: ReactNode }) {
  return (
    <div className={`am-msg pop ${agent ? "agent" : ""}`} style={agent ? ({ "--ac": agent.color } as React.CSSProperties) : undefined}>
      <div className="am-msg-head">
        {agent ? <AgentLogo agent={agent} size={20} /> : <span className="am-person">N</span>}
        <b>{agent ? agent.name : who}</b>
        {agent && <span className="am-tag">AGENT</span>}
        {verdict}
        <span className="am-at">now</span>
      </div>
      <div className="am-msg-body">{children}</div>
    </div>
  );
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
      <aside className="am-side">
        <div className="am-title">
          <Logo size={24} className="am-logo" />
          <span className="am-ws">
            <b>Watermelon</b>
            <small>3 repos · Git-Crew</small>
          </span>
          <Ico d={I.chev} size={11} />
        </div>
        <div className="am-search">
          <Ico d={I.search} size={12} />
          <span>Search PRs, threads</span>
          <kbd>Ctrl K</kbd>
        </div>
        <nav className="am-nav">
          <span className={onPr ? "" : "on"}>
            <Ico d={I.home} /> Home
          </span>
          <span>
            <Ico d={I.bot} /> Agents <i>6</i>
          </span>
          <span>
            <Ico d={I.list} /> All pull requests
          </span>
        </nav>
        <div className="am-repos">
          {SIDE.map((r) => (
            <div key={r.repo} className="am-repo">
              <div className="am-repo-head">
                <Ico d={I.chev} size={10} />
                <b>{r.repo}</b>
                <span className={`mk-role r-${r.role}`}>{r.role}</span>
                <span className="am-count">{r.count}</span>
              </div>
              {r.prs.map((p) => (
                <div key={p.n} className={`am-pr ${onPr && p.n === 170 ? "on" : ""}`}>
                  <PrIcon />
                  <span className="am-pr-tx">
                    <b>{p.title}</b>
                    <small>
                      #{p.n} · {p.at} ago
                      <span className="am-pr-agents">
                        {p.agents.map((a) => (
                          <AgentLogo key={a} agent={byId(a)} size={13} />
                        ))}
                      </span>
                    </small>
                  </span>
                  <span className="am-diffstat">
                    <span className="add">+{p.add}</span> <span className="del">-{p.del}</span>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </aside>

      <section className="am-stage">
        <div className={`am-home ${onPr ? "gone" : ""}`}>
          <div className="am-dither">
            <PixelField cell={3} />
          </div>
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
          <header className="am-head">
            <PrIcon size={14} />
            <b>Clone the whole workspace into the sandbox</b>
            <span className="am-crumb">pr-agent-clone #170</span>
            <span className="grow" />
            <span className="am-branch">
              <Ico d={I.branch} size={11} /> nihal/ws-clone → main
            </span>
          </header>
          <div className="am-tabs">
            <span className="on">
              <Ico d={I.chat} size={12} /> Conversation <i>{at("claw") ? 4 : at("review") ? 3 : 2}</i>
            </span>
            <span>
              <Ico d={I.file} size={12} /> Files changed <i>5</i>
            </span>
            <span>
              <span className={`am-dot ${at("fixed") ? "pass" : at("tested") ? "fail" : "run"}`} /> Checks <i>4</i>
            </span>
          </div>
          <div className="am-thread">
            <article className="am-card">
              <div className="am-card-top">
                <span className="am-person">N</span> <b>nihal</b> opened this pull request · 2h ago
              </div>
              <h4>Clone every repo in the workspace into the sandbox</h4>
              <p>Sandboxes now check out every repo in the active workspace at the PR&apos;s branch, so cross-repo tests run against the right code.</p>
              <div className="am-files">
                {[
                  ["clone.ts", 142, 18],
                  ["workspace.ts", 96, 9],
                  ["proxy.ts", 41, 4],
                ].map(([f, a, d]) => (
                  <span key={f as string} className="am-file">
                    <Ico d={I.file} size={11} /> {f} <span className="add">+{a}</span> <span className="del">-{d}</span>
                  </span>
                ))}
              </div>
            </article>

            <Msg who="nihal">
              <span className="am-mention">@hermes-gc</span> review #170 and run the tests across the workspace
              {at("eyes") && <span className="am-react pop">👀 1</span>}
            </Msg>

            {at("review") && (
              <Msg agent={hermes} verdict={<span className="am-verdict changes">requested changes</span>}>
                Ran 80 tests across 3 repos. Two fail in the worker: the clone step drops the branch for forks.
                <div className="am-diff">
                  <div className="am-diff-h">worker/sandbox/clone.ts</div>
                  <div className="d">- git clone --depth 1 {"${repo.url}"}</div>
                  <div className="a">+ git clone --depth 1 -b {"${pr.head.ref}"} {"${pr.head.repo.url}"}</div>
                </div>
              </Msg>
            )}

            {at("claw") && (
              <Msg agent={claw} verdict={at("fixed") ? <span className="am-verdict approve">pushed 3f9a2c1</span> : undefined}>
                {at("fixed") ? "Fixed the fork branch and re-ran the suite. 80 of 80 passing." : "Applying Hermes's suggestion and re-running the failing tests…"}
              </Msg>
            )}
          </div>
          <div className="am-dock">
            <div className="am-composer">
              <div className="am-field">
                <span className="am-ph">Ask agents to review, @mention agents or teammates, /commands</span>
              </div>
              <div className="am-bar">
                <span className="am-chip">
                  <AgentLogo agent={hermes} size={14} /> Hermes
                </span>
                <span className="am-chip">
                  <Mark name="github" size={11} /> Post on GitHub
                </span>
                <span className="grow" />
                <span className="am-send">
                  <Ico d={I.up} size={13} />
                </span>
              </div>
            </div>
          </div>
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
