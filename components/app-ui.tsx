import type { CSSProperties, ReactNode } from "react";
import { byId, type CrewMember } from "@/lib/crew";
import { AgentLogo, Logo } from "./agent-logo";
import { Mark } from "./marks";

/** Pieces of the desktop app's UI, shared by the hero window and the laptop in the chat section. */

export const PrIcon = ({ color = "#5fc07e", size = 13 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color} aria-hidden>
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
  </svg>
);

export const Ico = ({ d, size = 13 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

export const I = {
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
  right: "m9 6 6 6-6 6",
  up: "M12 19V5M5 12l7-7 7 7",
  clip: "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7",
  cpu: "M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3",
  lock: "M6 11h12v10H6zM9 11V8a3 3 0 0 1 6 0v3",
  branch: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  refresh: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5",
};

const PHOTOS: Record<string, string> = { FirePheonix: "/people/firepheonix.png" };

/** A teammate's avatar: their GitHub photo when we have one, otherwise their initial. */
export function Person({ who, className = "am-person", style }: { who: string; className?: string; style?: CSSProperties }) {
  const src = PHOTOS[who];
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`${className} photo`} src={src} alt="" style={style} />
  ) : (
    <span className={`${className} p-${who}`} style={style}>
      {who[0].toUpperCase()}
    </span>
  );
}

const SIDE = [
  { repo: "pr-agent-clone", role: "frontend", count: 50, prs: [
    { n: 170, title: "FirePheonix/ws-clone", add: 315, del: 34, at: "2h", agents: ["hermes", "openclaw"] },
    { n: 169, title: "priya/retry-result-cache", add: 295, del: 75, at: "8h", agents: ["antislop"] },
    { n: 168, title: "priya/usage-popover", add: 276, del: 117, at: "11h", agents: ["ponytail"] },
  ] },
  { repo: "gitcrew-worker", role: "worker", count: 52, prs: [
    { n: 241, title: "priya/mention-agents", add: 227, del: 27, at: "2h", agents: ["grokbot"] },
    { n: 240, title: "arjun/fix-flaky-run-lifecycle", add: 207, del: 68, at: "9h", agents: ["hermes"] },
  ] },
  { repo: "gitcrew-sandbox", role: "infra", count: 9, prs: [{ n: 23, title: "arjun/pin-base-image", add: 12, del: 4, at: "1d", agents: ["plainwords"] }] },
];

export function Sidebar({ onPr }: { onPr: boolean }) {
  return (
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
  );
}

export function PrHead({ count, checks }: { count: number; checks: "run" | "fail" | "pass" }) {
  return (
    <>
      <header className="am-head">
        <PrIcon size={14} />
        <b>Clone the whole workspace into the sandbox</b>
        <span className="am-crumb">pr-agent-clone #170</span>
        <span className="grow" />
        <span className="am-branch">
          <Ico d={I.branch} size={11} /> FirePheonix/ws-clone → main
        </span>
      </header>
      <div className="am-tabs">
        <span className="on">
          <Ico d={I.chat} size={12} /> Conversation <i>{count}</i>
        </span>
        <span>
          <Ico d={I.file} size={12} /> Files changed <i>5</i>
        </span>
        <span>
          <span className={`am-dot ${checks}`} /> Checks <i>4</i>
        </span>
      </div>
    </>
  );
}

export function PrCard() {
  return (
    <article className="am-card">
      <div className="am-card-top">
        <Person who="FirePheonix" /> <b>FirePheonix</b> opened this pull request · 2h ago
      </div>
      <h4>Clone every repo in the workspace into the sandbox</h4>
      <p>Sandboxes now check out every repo in the active workspace at the PR&apos;s branch, so cross-repo tests run against the right code.</p>
      <div className="am-files">
        {(
          [
            ["clone.ts", 142, 18],
            ["workspace.ts", 96, 9],
            ["proxy.ts", 41, 4],
          ] as const
        ).map(([f, a, d]) => (
          <FileChip key={f} name={f} add={a} del={d} />
        ))}
      </div>
    </article>
  );
}

export function FileChip({ name, add, del }: { name: string; add: number; del: number }) {
  return (
    <span className="am-file">
      <Ico d={I.file} size={11} /> {name} <span className="add">+{add}</span> <span className="del">-{del}</span>
    </span>
  );
}

export type Run = { tools: number; took: string; files: [string, number, number][] };

/** An agent's or teammate's message: avatar, name, AGENT tag, optional verdict, time, body and run details. */
export function Msg({ agent, who, at = "now", verdict, run, children }: { agent?: CrewMember; who?: string; at?: string; verdict?: ReactNode; run?: Run; children: ReactNode }) {
  return (
    <div className={`am-msg pop ${agent ? "agent" : ""}`} style={agent ? ({ "--ac": agent.color } as CSSProperties) : undefined}>
      <div className="am-msg-head">
        {agent ? <AgentLogo agent={agent} size={20} /> : <Person who={who ?? "?"} />}
        <b>{agent ? agent.name : who}</b>
        {agent && <span className="am-tag">AGENT</span>}
        {verdict}
        <span className="am-at">{at}</span>
      </div>
      <div className="am-msg-body">
        {children}
        {run && (
          <div className="am-run">
            <span className="am-run-toggle">
              <Ico d={I.right} size={11} /> {run.tools} tool calls
            </span>
            <div className="am-run-meta">
              <span>{run.took}</span>
              <Ico d={I.copy} size={11} />
              <Ico d={I.refresh} size={11} />
              {run.files.map(([f, a, d]) => (
                <FileChip key={f} name={f} add={a} del={d} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Your own message, right-aligned in a raised box like the app. */
export function Mine({ children }: { children: ReactNode }) {
  return (
    <div className="am-msg am-mine pop">
      <div className="am-mine-box">{children}</div>
    </div>
  );
}

export function Dock({ agent }: { agent: CrewMember }) {
  return (
    <div className="am-dock">
      <div className="am-composer">
        <div className="am-field">
          <span className="am-ph">Ask agents to review, @mention agents or teammates, /commands</span>
          <kbd className="am-hint">Ctrl L to focus</kbd>
        </div>
        <div className="am-bar">
          <span className="am-chip">
            <AgentLogo agent={agent} size={14} /> {agent.name} <em>Claude Opus</em> <Ico d={I.chev} size={10} />
          </span>
          <span className="am-chip">
            <Mark name="github" size={11} /> Post on GitHub <Ico d={I.chev} size={10} />
          </span>
          <span className="grow" />
          <Ico d={I.clip} size={13} />
          <span className="am-send">
            <Ico d={I.up} size={13} />
          </span>
        </div>
      </div>
    </div>
  );
}
