"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo } from "./agent-logo";

const ROLL = ["openclaw", "hermes", "antislop", "ponytail"].map(byId);

export function Roller() {
  const [i, setI] = useState(0);
  const [width, setWidth] = useState<number>();
  const items = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % ROLL.length), 2200);
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const measure = () => setWidth(items.current[i]?.offsetWidth);
    measure();
    document.fonts?.ready.then(measure);
  }, [i]);

  return (
    <span className="roller" style={{ width }} aria-live="polite">
      <span className="sr-only">{ROLL[i].name}</span>
      {ROLL.map((a, n) => (
        <span
          key={a.id}
          ref={(el) => {
            items.current[n] = el;
          }}
          className={`roll-item ${n === i ? "on" : n === (i + ROLL.length - 1) % ROLL.length ? "out" : ""}`}
          style={{ color: a.color }}
          aria-hidden
        >
          <AgentLogo agent={a} size={26} />
          {a.name}
        </span>
      ))}
    </span>
  );
}
