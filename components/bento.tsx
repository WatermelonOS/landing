import { byId } from "@/lib/crew";
import { Mark, type MarkName } from "./marks";
import { AgentLogo } from "./agent-logo";

function Card({ k, h, p, className = "", children }: { k: string; h: string; p: string; className?: string; children: React.ReactNode }) {
  return (
    <article className={`bento-card reveal ${className}`}>
      <div className="bento-vis">{children}</div>
      <div className="bento-tx">
        <span className="mono-label">{k}</span>
        <h3>{h}</h3>
        <p>{p}</p>
      </div>
    </article>
  );
}

const INBOX = [
  ["pr-agent-clone", "frontend", "#172", "Composer usage popover", "hermes", "Reviewing"],
  ["gitcrew-worker", "worker", "#88", "Retry webhooks with jitter", "antislop", "2 nits"],
  ["claw-web", "frontend", "#41", "Fix checkout redirect loop", "openclaw", "Fix pushed"],
  ["gitcrew-sandbox", "infra", "#23", "Pin the base image digest", "ponytail", "Approved"],
] as const;

function Inbox() {
  return (
    <div className="v-inbox">
      <div className="v-inbox-h">
        <span>All workspaces</span>
        <span className="v-pill">24 open · 6 need you</span>
      </div>
      {INBOX.map(([repo, role, n, title, agent, st]) => {
        const a = byId(agent);
        return (
          <div key={n + repo} className="v-row">
            <AgentLogo agent={a} size={20} />
            <span className="v-title">
              <b>{title}</b>
              <small>
                {repo} {n}
              </small>
            </span>
            <span className={`mk-role r-${role}`}>{role}</span>
            <span className="v-st" style={{ color: a.color }}>
              {st}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Logs() {
  return (
    <div className="v-term">
      <div className="v-term-h">
        <span className="dot bad" /> sandbox/clone.test.ts <span className="v-dim">· run 2 of 2</span>
      </div>
      <pre>
        <span className="v-dim">  38 |</span> expect(branch).toBe(&quot;feat/forks&quot;){"\n"}
        <span className="bad">     ^ received &quot;main&quot;</span>
        {"\n"}
        <span className="v-dim">  at cloneWorkspace (clone.ts:41)</span>
        {"\n\n"}
        <span className="ok">✓ 78 passed</span> <span className="bad">✗ 2 failed</span>
        {"\n"}
        <span className="v-dim">exit 1 · 41.8s · node 22 · pnpm 9</span>
      </pre>
    </div>
  );
}

function Browser() {
  const claw = byId("openclaw");
  return (
    <div className="v-browser">
      <div className="v-browser-bar">
        <i />
        <i />
        <i />
        <span>preview.watermelon.dev/checkout</span>
      </div>
      <div className="v-browser-page">
        <div className="v-sk w60" />
        <div className="v-sk w40" />
        <div className="v-sk-row">
          <div className="v-sk box" />
          <div className="v-sk box" />
        </div>
        <span className="v-btn">Place order</span>
        <span className="v-cursor" aria-hidden>
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M2 1.5 13 8.2l-5 .9-2.4 4.6z" fill="#0a0a0b" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <AgentLogo agent={claw} size={18} />
        </span>
      </div>
    </div>
  );
}

const APPS: [MarkName | null, string, string][] = [
  ["gmail", "Gmail", "#ea4335"],
  ["sheets", "Sheets", "#0f9d58"],
  ["linear", "Linear", "#5e6ad2"],
  ["notion", "Notion", "#111"],
  ["jira", "Jira", "#2684ff"],
  [null, "Slack", "#4a154b"],
];

function Integrations() {
  return (
    <div className="v-apps">
      <div className="v-hub">
        <span>Composio</span>
      </div>
      {APPS.map(([m, name, c], n) => (
        <span key={name} className="v-app" style={{ ["--n" as string]: n, ["--c" as string]: c }}>
          {m ? <Mark name={m} size={15} color={c} /> : <b style={{ color: c }}>#</b>}
          {name}
        </span>
      ))}
    </div>
  );
}

function Usage() {
  return (
    <div className="v-usage">
      <div className="v-usage-row">
        <span>Today</span>
        <span className="v-meter">
          <span style={{ width: "62%" }} />
        </span>
        <b>62%</b>
      </div>
      <div className="v-usage-row">
        <span>This week</span>
        <span className="v-meter">
          <span style={{ width: "38%" }} />
        </span>
        <b>38%</b>
      </div>
      <div className="v-usage-foot">
        <span>Resets in 7h 12m</span>
        <span className="v-up">Upgrade</span>
      </div>
    </div>
  );
}

export function Bento() {
  return (
    <div className="bento">
      <Card className="wide" k="Inbox" h="Every PR in every repo, in one queue" p="Workspaces roll up open PRs across repos and orgs, sorted by what needs you. See which agent is on which PR at a glance.">
        <Inbox />
      </Card>
      <Card k="Checks" h="Failing tests, with the actual logs" p="Every run keeps its terminal output, so a red check comes with the line that broke it.">
        <Logs />
      </Card>
      <Card k="Computer use" h="Agents that click through your UI" p="OpenClaw drives a cloud browser against preview deploys to check flows that unit tests miss.">
        <Browser />
      </Card>
      <Card k="Integrations" h="Reports where your team already looks" p="Through Composio, agents can file a Linear issue, email a summary or update a release sheet when you ask.">
        <Integrations />
      </Card>
      <Card k="Usage" h="Limits you can actually see" p="Daily and weekly usage live right in the composer. No surprise bills at the end of the month.">
        <Usage />
      </Card>
    </div>
  );
}
