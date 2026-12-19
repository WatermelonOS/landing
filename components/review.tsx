import type { CSSProperties } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo } from "./agent-logo";
import { Mark, type MarkName } from "./marks";

const SKIM = [
  ["Read the changed files", "5 files"],
  ["Built the project", "not run"],
  ["Ran the test suite", "not run"],
  ["Checked the repos it touches", "skipped"],
  ["Opened the UI", "skipped"],
];

const FULL: [string, string, "ok" | "warn"][] = [
  ["Read the changed files", "5 files · 412 lines", "ok"],
  ["Cloned the workspace", "3 repos · 4.1s", "ok"],
  ["Built from your Docker image", "node 22 · 38s", "ok"],
  ["Ran the test suite", "78 of 80 passed", "warn"],
  ["Clicked through checkout", "6 steps · 2 screenshots", "ok"],
];

export function Receipts() {
  const hermes = byId("hermes");
  return (
    <div className="receipts">
      <article className="receipt skim reveal">
        <header>
          <span className="receipt-ic">Δ</span>
          <span>
            <b>Diff-only review</b>
            <small>reads the patch, guesses the rest</small>
          </span>
        </header>
        <ul>
          {SKIM.map(([k, v], i) => (
            <li key={k} style={{ "--i": i } as CSSProperties}>
              <span className={`tick ${i === 0 ? "ok" : "none"}`} />
              <span>{k}</span>
              <em>{v}</em>
            </li>
          ))}
        </ul>
        <footer>
          <span className="quote">“Looks good overall. Consider adding tests.”</span>
        </footer>
      </article>

      <article className="receipt full reveal" style={{ "--i": 1 } as CSSProperties}>
        <header>
          <AgentLogo agent={hermes} size={30} />
          <span>
            <b>Watermelon review</b>
            <small>Hermes ran it in a sandbox · 52s</small>
          </span>
          <span className="receipt-live">finished</span>
        </header>
        <ul>
          {FULL.map(([k, v, s], i) => (
            <li key={k} style={{ "--i": i } as CSSProperties}>
              <span className={`tick ${s}`} />
              <span>{k}</span>
              <em>{v}</em>
            </li>
          ))}
        </ul>
        <footer>
          <span className="verdict">Requested changes</span>
          <span>2 inline comments, each with the failing test output</span>
          <span className="fix">
            <Mark name="github" size={11} /> fix 3f9a2c1
          </span>
        </footer>
      </article>
    </div>
  );
}

const KEYS: [MarkName | null, string][] = [
  ["anthropic", "Anthropic"],
  ["openai", "OpenAI"],
  ["xai", "xAI"],
  [null, "OpenRouter"],
];

const COMPUTE: [MarkName, string, string][] = [
  ["blaxel", "Managed sandboxes", "We run Blaxel microVMs for you"],
  ["blaxel", "Your Blaxel account", "Runs bill to you, data stays with you"],
  ["docker", "Docker on your machine", "Fully local, nothing leaves your laptop"],
];

export function Byo() {
  return (
    <div className="byo">
      <article className="byo-card reveal">
        <span className="mono-label">Models</span>
        <h3>Your keys, or ours</h3>
        <p>Plug in the providers you already pay for. Keys are encrypted at rest and only added to requests at the proxy.</p>
        <div className="byo-keys">
          {KEYS.map(([m, name]) => (
            <span key={name} className="byo-key">
              {m ? <Mark name={m} size={14} /> : <span className="mq-mono">O</span>}
              {name}
            </span>
          ))}
        </div>
      </article>

      <article className="byo-card reveal" style={{ "--i": 1 } as CSSProperties}>
        <span className="mono-label">Compute</span>
        <h3>Run it where you want</h3>
        <p>Pick per workspace. The agent and the review are the same either way.</p>
        <div className="byo-compute">
          {COMPUTE.map(([m, name, hint], i) => (
            <div key={name} className={`byo-opt ${i === 0 ? "on" : ""}`}>
              <span className="byo-radio" />
              <Mark name={m} size={14} />
              <span>
                <b>{name}</b>
                <small>{hint}</small>
              </span>
            </div>
          ))}
        </div>
      </article>

      <article className="byo-card reveal" style={{ "--i": 2 } as CSSProperties}>
        <span className="mono-label">Environment</span>
        <h3>Same image as your CI</h3>
        <p>Point the workspace at a Dockerfile and every sandbox boots from it, so &ldquo;works in review&rdquo; means works in CI.</p>
        <pre className="byo-code">
          <span className="c"># Dockerfile</span>
          {"\n"}
          <span className="k">FROM</span> node:22-bookworm{"\n"}
          <span className="k">RUN</span> corepack enable{"\n"}
          <span className="k">RUN</span> apt-get install -y postgresql-16{"\n"}
          <span className="k">COPY</span> . /workspace
        </pre>
      </article>
    </div>
  );
}
