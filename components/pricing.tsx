import type { CSSProperties } from "react";
import { Dither } from "./dither";
import { Mark } from "./marks";

type Plan = {
  id: string;
  name: string;
  price: string;
  per?: string;
  pitch: string;
  cta: string;
  href: string;
  features: string[];
  dark?: boolean;
  tag?: string;
};

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    per: "forever",
    pitch: "For maintainers who bring their own keys and compute. Every agent, every feature.",
    cta: "Download free",
    href: "#download",
    tag: "For maintainers",
    features: [
      "All six agents, sandboxed ones included",
      "Unlimited workspaces and repos",
      "Your Anthropic, OpenAI, xAI or OpenRouter keys",
      "Sandboxes on your Docker or your own Blaxel account",
      "Computer use, integrations, private threads",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$20",
    per: "per month",
    pitch: "We manage the models, keys and sandboxes. Install, sign in, tag an agent.",
    cta: "Upgrade in the app",
    href: "#download",
    dark: true,
    features: [
      "Everything in Free",
      "No API keys needed: Claude, GPT and Grok included",
      "Managed Blaxel sandboxes, nothing to run yourself",
      "Daily and weekly limits you can see in the composer",
      "Mix in your own keys any time, they never use credits",
    ],
  },
  {
    id: "team",
    name: "Team",
    price: "$60",
    per: "per seat / month",
    pitch: "For maintainer teams and companies sharing one crew across an org.",
    cta: "Upgrade in the app",
    href: "#download",
    features: [
      "Everything in Pro",
      "Shared credits across the workspace",
      "Members, roles and per-repo policies",
      "Spend caps per agent and per person",
      "Usage history by day, agent and workspace",
    ],
  },
];

export function Pricing() {
  return (
    <>
      <div className="plans">
        {PLANS.map((p, i) => (
          <article key={p.id} className={`plan reveal ${p.dark ? "dark" : ""}`} style={{ "--i": i } as CSSProperties}>
            {p.dark && <Dither tone="dark" cell={3} />}
            <header>
              <span className="plan-name">{p.name}</span>
              {p.tag && <span className="plan-tag">{p.tag}</span>}
              {p.dark && <span className="plan-tag inv">We manage it</span>}
            </header>
            <div className="plan-price">
              <b>{p.price}</b>
              {p.per && <span>{p.per}</span>}
            </div>
            <p className="plan-pitch">{p.pitch}</p>
            <a className={`btn btn-lg ${p.dark ? "btn-paper" : "btn-ink"}`} href={p.href}>
              {p.cta}
            </a>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="plans-note reveal">
        <Mark name="github" size={13} /> The app is open source. Managed plans pay for the models and machines we run for you, never for features.
      </p>
    </>
  );
}
