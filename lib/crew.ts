/** `inset` pads an image inside its rounded tile, for logos that run to the edge of their canvas. */
export type AgentMark = { img: string; bg: string; inset?: number } | { mark: "xai"; bg: string; fg: string } | { letters: string };

export type CrewMember = {
  id: string;
  name: string;
  handle: string;
  color: string;
  kind: "sandboxed" | "conversational";
  role: string;
  blurb: string;
  logo: AgentMark;
};

export const CREW: CrewMember[] = [
  {
    id: "hermes",
    name: "Hermes",
    handle: "@hermes-gc",
    color: "#7a62e0",
    kind: "sandboxed",
    role: "Deep reviewer",
    blurb: "Clones every repo in the workspace, runs the tests and type checks, and remembers your codebase between runs.",
    logo: { img: "/agents/hermes.png", bg: "#ffffff" },
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    handle: "@openclaw-gc",
    color: "#e5483f",
    kind: "sandboxed",
    role: "Hands-on fixer",
    blurb: "Reproduces the bug, pushes the smallest fix to the branch, and drives a cloud browser to check the flow end to end.",
    logo: { img: "/agents/openclaw.svg", bg: "#fff1ef", inset: 0.14 },
  },
  {
    id: "antislop",
    name: "AntiSlop",
    handle: "@antislop-gc",
    color: "#3f9f2a",
    kind: "conversational",
    role: "Slop detector",
    blurb: "Flags AI slop, dead code and over-engineering in the diff. Fast, cheap, and never needs a machine.",
    logo: { letters: "As" },
  },
  {
    id: "ponytail",
    name: "Ponytail",
    handle: "@ponytail-gc",
    color: "#e07b2c",
    kind: "conversational",
    role: "Minimal diffs",
    blurb: "Suggests the smallest possible change as a GitHub suggestion block. Never refactors what it wasn't asked to.",
    logo: { letters: "Pt" },
  },
  {
    id: "grokbot",
    name: "Grokbot",
    handle: "@grokbot-gc",
    color: "#2a2a2e",
    kind: "conversational",
    role: "Second opinion",
    blurb: "A quick second read on xAI's Grok models. Explains a diff in plain words when you're short on time.",
    logo: { mark: "xai", bg: "#0a0a0b", fg: "#ffffff" },
  },
  {
    id: "plainwords",
    name: "Plain Words",
    handle: "@plainwords-gc",
    color: "#4f7fe0",
    kind: "conversational",
    role: "Clear writing",
    blurb: "Rewrites PR descriptions, changelogs and review comments so the next person understands them on first read.",
    logo: { letters: "Pw" },
  },
];

export const byId = (id: string) => CREW.find((c) => c.id === id)!;
