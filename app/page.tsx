import type { CSSProperties } from "react";
import { Bento } from "@/components/bento";
import { DownloadButton } from "@/components/download";
import { AgentLogo, Logo } from "@/components/agent-logo";
import { Mark, type MarkName } from "@/components/marks";
import { HeroMotion } from "@/components/hero-motion";
import { Nav } from "@/components/nav";
import { Pipeline } from "@/components/pipeline";
import { Roller } from "@/components/roller";
import { Dither } from "@/components/dither";
import { Pricing } from "@/components/pricing";
import { Byo, Receipts } from "@/components/review";
import { MergeScene, PileUpScene } from "@/components/scenes";
import { DevicesScene } from "@/components/devices";
import { CREW } from "@/lib/crew";
import { REPO, RELEASES, TARGETS, VERSION, type Os } from "@/lib/site";

function Hero() {
  return (
    <HeroMotion>
      <picture className="hero-sky" aria-hidden>
        <source media="(max-width: 760px)" srcSet="/sky-sm.webp" />
        <img src="/sky.webp" alt="" fetchPriority="high" />
      </picture>
      <div className="hero-grain" aria-hidden />
      <div className="hero-copy">
          <a className="pill-link rise" href="#chat" style={{ "--d": 0 } as CSSProperties}>
            <span className="pill-dot" aria-hidden />
            Open source is moving fast. So should maintainers.
            <span aria-hidden>→</span>
          </a>
          <h1 className="h-hero rise" style={{ "--d": 1 } as CSSProperties}>
            Open source deserves <span className="dim">a better operating system.</span>
          </h1>
          <p className="hero-sub rise" style={{ "--d": 2 } as CSSProperties}>
            <span className="hero-sub-lead">
              Sandboxed <Roller />
            </span>
            <span>that execute, test and review those PRs.</span>
          </p>
          <div className="hero-ctas rise" style={{ "--d": 3 } as CSSProperties}>
            <DownloadButton />
            <a className="btn btn-glass btn-lg" href={REPO} target="_blank" rel="noreferrer">
              <Mark name="github" size={16} />
              Star on GitHub
            </a>
          </div>
          <div className="hero-os rise" style={{ "--d": 4 } as CSSProperties}>
            <span>Free and open source · v{VERSION}</span>
            <span className="hero-os-marks" aria-label="Available for macOS, Windows, Ubuntu, Debian, Fedora, Arch and any Linux via AppImage">
              {(["apple", "windows", "ubuntu", "debian", "fedora", "arch", "linux"] as MarkName[]).map((m) => (
                <Mark key={m} name={m} size={14} />
              ))}
            </span>
          </div>
      </div>
    </HeroMotion>
  );
}

const WORKS: [MarkName | null, string][] = [
  ["github", "GitHub"],
  ["anthropic", "Anthropic"],
  ["openai", "OpenAI"],
  ["xai", "xAI"],
  ["blaxel", "Blaxel"],
  ["docker", "Docker"],
  [null, "Mastra"],
  [null, "Composio"],
  ["linear", "Linear"],
  ["notion", "Notion"],
  ["gmail", "Gmail"],
  ["sheets", "Google Sheets"],
];

function Marquee() {
  const row = WORKS.map(([m, name]) => (
    <span key={name} className="mq-item">
      {m ? <Mark name={m} size={17} /> : <span className="mq-mono">{name[0]}</span>}
      {name}
    </span>
  ));
  return (
    <section className="marquee" aria-label="Works with">
      <span className="mono-label">Works with</span>
      <div className="mq-track">
        <div className="mq-row">{row}</div>
        <div className="mq-row" aria-hidden>
          {row}
        </div>
      </div>
    </section>
  );
}

function SecHead({ k, title, dim, sub, center }: { k: string; title: string; dim: string; sub?: string; center?: boolean }) {
  return (
    <header className={`sec-head reveal ${center ? "center" : ""}`}>
      <span className="mono-label">{k}</span>
      <h2 className="h-sec">
        {title} <span className="dim">{dim}</span>
      </h2>
      {sub && <p className="lede">{sub}</p>}
    </header>
  );
}

function Problem() {
  return (
    <section className="sec split" id="problem">
      <div className="split-tx">
        <SecHead k="The problem" title="PRs pile up faster" dim="than anyone can review them." sub="AI made opening pull requests nearly free. Reviewing them didn't get any cheaper. Maintainers are still cloning branches by hand, one repo at a time." />
        <dl className="stats reveal">
          <div>
            <dt>One tab per repo</dt>
            <dd>The frontend, API and worker each have their own queue, so nobody sees the whole change.</dd>
          </div>
          <div>
            <dt>Clone, install, test</dt>
            <dd>Checking a PR properly means setting up a branch locally, every single time.</dd>
          </div>
          <div>
            <dt>Broken after merge</dt>
            <dd>A change that passes in its own repo breaks the repo that depends on it.</dd>
          </div>
        </dl>
      </div>
      <div className="split-vis reveal">
        <PileUpScene />
      </div>
    </section>
  );
}

function Chat() {
  return (
    <section className="sec" id="chat">
      <SecHead
        k="Every PR is a chat"
        title="The GitHub thread, as a chat."
        dim="Both stay in sync."
        sub="Watermelon pulls the whole PR conversation, commit by commit, into a chat you can actually read. Reply from either side: what you write here is posted to GitHub, and what lands on GitHub shows up here."
        center
      />
      <DevicesScene />
    </section>
  );
}

function RealReviews() {
  return (
    <section className="sec" id="reviews">
      <SecHead
        k="Real reviews"
        title="Most AI reviews read the diff."
        dim="Watermelon runs it."
        sub="Hermes and OpenClaw clone your repos into a sandbox, build them, run the tests and click through the UI. You get a finished review that shows its work, not a half-read guess."
      />
      <Receipts />
    </section>
  );
}

function BringYourOwn() {
  return (
    <section className="sec" id="byo">
      <SecHead k="Bring your own" title="Your models, your machines," dim="your environment." center />
      <Byo />
    </section>
  );
}

const ROLES = [
  ["frontend", "pr-agent-clone"],
  ["worker", "gitcrew-worker"],
  ["infra", "gitcrew-sandbox"],
  ["docs", "docs"],
];

function Workspaces() {
  return (
    <section className="sec split flip" id="workspaces">
      <div className="split-vis reveal">
        <MergeScene />
      </div>
      <div className="split-tx">
        <SecHead
          k="Workspaces"
          title="Your product is more than one repo."
          dim="Review it that way."
          sub="Group the frontend, backend, workers and infra into one workspace, across orgs. Agents clone all of it, so a change to the API gets tested against the app that calls it."
        />
        <ul className="roles reveal">
          {ROLES.map(([role, repo]) => (
            <li key={role}>
              <span className={`mk-role r-${role}`}>{role}</span>
              <code>{repo}</code>
            </li>
          ))}
          <li className="roles-more">+ any repo you give Watermelon access to</li>
        </ul>
      </div>
    </section>
  );
}

function How() {
  return (
    <section className="sec" id="how">
      <SecHead k="How it works" title="From a mention" dim="to a merged fix." />
      <Pipeline />
    </section>
  );
}

function Crew() {
  return (
    <section className="sec" id="crew">
      <SecHead
        k="The crew"
        title="Six agents."
        dim="Each one does one job well."
        sub="Two of them get a full machine to run your code. The rest read the diff and talk. None of them say a word until you tag them."
      />
      <div className="crew">
        {CREW.map((a, n) => (
          <article key={a.id} className="crew-card reveal" style={{ "--ac": a.color, "--i": n } as CSSProperties}>
            <Dither tone="light" cell={3} variant="fade" />
            <div className="crew-top">
              <AgentLogo agent={a} size={64} />
              <span className={`crew-kind ${a.kind}`}>{a.kind === "sandboxed" ? "Runs in a sandbox" : "Reads and replies"}</span>
            </div>
            <h3>{a.name}</h3>
            <div className="crew-meta">
              <code>{a.handle}</code>
              <span>{a.role}</span>
            </div>
            <p>{a.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="sec" id="features">
      <SecHead k="Inside the app" title="Everything a maintainer needs," dim="in one window." center />
      <Bento />
    </section>
  );
}

function Privacy() {
  return (
    <section className="band" aria-labelledby="privacy-h">
      <div className="band-in">
        <Dither tone="dark" cell={3} />
        <div className="band-tx reveal">
          <span className="mono-label">Privacy</span>
          <h2 className="h-sec" id="privacy-h">
            Your conversation stays on GitHub. <span className="dim">Not on our servers.</span>
          </h2>
        </div>
        <ul className="band-list reveal">
          <li>
            <b>GitHub is the record.</b> What you write in Watermelon is posted to the PR with your own token. We don&apos;t keep a copy.
          </li>
          <li>
            <b>Sandboxes are disposable.</b> Each run gets a fresh microVM that is destroyed when the review lands.
          </li>
          <li>
            <b>Keys never enter the machine.</b> An egress proxy adds them to outgoing requests, so code under review can&apos;t read them.
          </li>
          <li>
            <b>Private threads stay local.</b> Notes you keep to yourself live on your device only.
          </li>
        </ul>
      </div>
    </section>
  );
}

const OS_CARDS: { os: Os; name: string; mark: MarkName; note: string }[] = [
  { os: "mac", name: "macOS", mark: "apple", note: "macOS 12 or later" },
  { os: "windows", name: "Windows", mark: "windows", note: "Windows 10 and 11, x64" },
  { os: "linux", name: "Linux", mark: "linux", note: "x86_64 · glibc 2.31+" },
];

function Download() {
  return (
    <section className="sec" id="download">
      <SecHead k="Download" title="Install Watermelon" dim="on the machine you already use." center />
      <div className="dl-grid">
        {OS_CARDS.map((c) => (
          <div key={c.os} className={`dl-card reveal ${c.os}`}>
            <Dither tone="light" cell={3} variant="clouds" />
            <div className="dl-card-h">
              <span className="dl-card-ic">
                <Mark name={c.mark} size={22} />
              </span>
              <span>
                <b>{c.name}</b>
                <small>{c.note}</small>
              </span>
            </div>
            <div className="dl-card-list">
              {TARGETS.filter((t) => t.os === c.os).map((t) => (
                <a key={t.id} href={t.href} className="dl-line">
                  <Mark name={t.mark} size={15} />
                  <span>
                    <b>{t.label}</b>
                    <small>{t.command ? <code>{t.command}</code> : t.detail}</small>
                  </span>
                  <span className="dl-arrow" aria-hidden>
                    ↓
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="dl-note reveal">
        v{VERSION} · <a href={RELEASES}>Release notes and checksums</a> · or build it yourself from <a href={REPO}>source</a>
      </p>
    </section>
  );
}

const FAQ = [
  ["Is Watermelon free?", "Yes, for every feature. Bring your own model keys and run sandboxes on your own Docker or Blaxel account, and you only pay those providers. Pro and Team are for people who'd rather we manage the keys, models and sandboxes."],
  ["What do the paid plans actually pay for?", "The models and machines we run for you: managed Claude, GPT and Grok, and managed Blaxel sandboxes, metered as credits with daily and weekly limits shown in the app. Your own keys never use credits."],
  ["Do agents comment on PRs I didn't ask about?", "No. There's no router and no auto-review. An agent only acts when someone tags it, either in Watermelon or directly in a GitHub comment."],
  ["Which agents run my code?", "Hermes and OpenClaw get a sandbox: a fresh Blaxel microVM or a container on your own Docker, with every repo in the workspace cloned. AntiSlop, Ponytail, Grokbot and Plain Words only read the diff and reply."],
  ["Where do my API keys go?", "Keys are envelope-encrypted at rest. During a run they're added to outgoing requests by an egress proxy, so code running in the sandbox never sees them."],
  ["Do you store my conversations?", "GitHub is the record. Messages you send are posted to the PR with your token. Private threads are kept on your device only."],
  ["Which platforms are supported?", "macOS (Apple Silicon and Intel), Windows 10 and 11, and Linux as .deb, .rpm, AUR or AppImage."],
];

function Faq() {
  return (
    <section className="sec faq" id="faq">
      <SecHead k="FAQ" title="Questions," dim="answered." />
      <div className="faq-list reveal">
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span className="faq-x" aria-hidden />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section className="sec" id="pricing">
      <SecHead
        k="Pricing"
        title="Free for maintainers."
        dim="Pay only if you want us to run it."
        sub="Bring your own keys and compute and Watermelon costs nothing. If you'd rather not juggle API keys and sandboxes, a managed plan handles all of it."
        center
      />
      <Pricing />
    </section>
  );
}

function Cta() {
  return (
    <section className="cta">
      <div className="cta-card reveal">
        <Dither tone="dark" cell={3} />
        <div className="cta-slice" aria-hidden>
          <img src="/brand/mascot.webp" alt="" width={220} height={220} />
        </div>
        <span className="cta-free">Free for maintainers · open source</span>
        <h2 className="h-sec">
          Give your PR queue a crew. <span className="dim">Keep the final say.</span>
        </h2>
        <div className="hero-ctas">
          <DownloadButton />
          <a className="btn btn-ghost-dark btn-lg" href={REPO} target="_blank" rel="noreferrer">
            <Mark name="github" size={16} />
            View source
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <a href="#" className="brand">
          <Logo size={30} />
          <span>Watermelon</span>
        </a>
        <nav className="foot-links" aria-label="Footer">
          <a href="#workspaces">Workspaces</a>
          <a href="#crew">Crew</a>
          <a href="#download">Download</a>
          <a href={REPO}>GitHub</a>
          <a href={RELEASES}>Changelog</a>
        </nav>
        <span className="foot-note">Made for open source maintainers</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <Chat />
        <RealReviews />
        <Workspaces />
        <How />
        <BringYourOwn />
        <Crew />
        <Features />
        <Privacy />
        <Plans />
        <Download />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
