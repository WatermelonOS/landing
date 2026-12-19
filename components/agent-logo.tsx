import type { CSSProperties } from "react";
import type { CrewMember } from "@/lib/crew";
import { Mark } from "./marks";

export function AgentLogo({ agent, size = 28, className = "" }: { agent: CrewMember; size?: number; className?: string }) {
  const { logo } = agent;
  const style = { width: size, height: size, "--ac": agent.color, fontSize: size * 0.4 } as CSSProperties;
  if ("img" in logo)
    return (
      <span className={`agent-logo ${className}`} style={{ ...style, background: logo.bg }} aria-hidden>
        <img src={logo.img} alt="" width={size} height={size} draggable={false} style={logo.inset ? { padding: size * logo.inset, objectFit: "contain" } : undefined} />
      </span>
    );
  if ("mark" in logo)
    return (
      <span className={`agent-logo ${className}`} style={{ ...style, background: logo.bg, color: logo.fg }} aria-hidden>
        <Mark name={logo.mark} size={size * 0.52} />
      </span>
    );
  return (
    <span className={`agent-logo letters ${className}`} style={style} aria-hidden>
      {logo.letters}
    </span>
  );
}

export function Logo({ size = 30, className = "" }: { size?: number; className?: string }) {
  const src = size > 64 ? "/brand/watermelon-256.png" : size > 32 ? "/brand/watermelon-128.png" : "/brand/watermelon-64.png";
  return <img className={`wm-logo ${className}`} src={src} alt="" width={size} height={size} draggable={false} />;
}
