"use client";

import { useEffect, useState } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo } from "./agent-logo";

const ROLL = ["openclaw", "hermes", "antislop", "ponytail"].map(byId);

export function Roller() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % ROLL.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="roller" aria-live="polite">
      <span className="sr-only">{ROLL[i].name}</span>
      {ROLL.map((a, n) => (
        <span
          key={a.id}
          className={`roll-item ${n === i ? "on" : n === (i + ROLL.length - 1) % ROLL.length ? "out" : ""}`}
          style={{ color: a.color }}
          aria-hidden
        >
          <AgentLogo agent={a} size={22} />
          {a.name}
        </span>
      ))}
    </span>
  );
}
