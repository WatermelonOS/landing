"use client";

import { useEffect, useRef, useState } from "react";
import { byId } from "@/lib/crew";
import { AgentLogo } from "./agent-logo";
import { Mark } from "./marks";

type Item = {
  at: number;
  from: "gh" | "wm";
  who: string;
  agent?: string;
  text: string;
  code?: string;
};

const LOOP = 14000;
const HOP = 900;
const ITEMS: Item[] = [
  { at: 400, from: "gh", who: "priya", text: "Does this still work when the PR comes from a fork?" },
  { at: 2600, from: "wm", who: "nihal", text: "@hermes-gc can you check forks across the workspace?" },
  { at: 5600, from: "gh", who: "Hermes", agent: "hermes", text: "Two tests fail for forks: the clone step drops the head branch.", code: "worker/sandbox/clone.ts · L41" },
  { at: 8400, from: "wm", who: "nihal", text: "@openclaw-gc push the fix please" },
  { at: 10600, from: "gh", who: "OpenClaw", agent: "openclaw", text: "Pushed 3f9a2c1. 80 of 80 passing." },
];

function useClock() {
  const [t, setT] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(LOOP - 1500);
      return;
    }
    let visible = false;
    let last = performance.now();
    let acc = 0;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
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

const shown = (i: Item, side: "gh" | "wm", t: number) => t >= (i.from === side ? i.at : i.at + HOP);

function Body({ text }: { text: string }) {
  const m = text.match(/^(@[\w-]+)(.*)$/);
  return m ? (
    <>
      <span className="sy-mention">{m[1]}</span>
      {m[2]}
    </>
  ) : (
    <>{text}</>
  );
}

function Avatar({ i, size }: { i: Item; size: number }) {
  return i.agent ? <AgentLogo agent={byId(i.agent)} size={size} /> : <span className={`sy-person p-${i.who}`} style={{ width: size, height: size }}>{i.who[0].toUpperCase()}</span>;
}

export function SyncScene() {
  const { t, ref } = useClock();
  const fading = t > LOOP - 700;
  const flying = ITEMS.filter((i) => t >= i.at && t < i.at + HOP);

  return (
    <div ref={ref} className={`sync ${fading ? "fading" : ""}`} role="img" aria-label="A pull request conversation mirrored between GitHub and the Watermelon app">
      <div className="sy-panel gh">
        <div className="sy-bar">
          <Mark name="github" size={14} />
          <span>
            <b>Git-Crew/pr-agent-clone</b> · Pull request #170
          </span>
        </div>
        <div className="sy-gh-title">
          Clone the whole workspace into the sandbox <span>#170</span>
        </div>
        <div className="sy-gh-feed">
          {ITEMS.filter((i) => shown(i, "gh", t)).map((i) => (
            <div key={i.at} className="sy-gh-item pop">
              <Avatar i={i} size={22} />
              <div className="sy-gh-box">
                <div className="sy-gh-head">
                  <b>{i.agent ? `${i.who.toLowerCase()}-gc` : i.who}</b>
                  {i.agent && <span className="sy-bot">bot</span>} commented
                  {i.from === "wm" && <span className="sy-via">via Watermelon</span>}
                </div>
                <div className="sy-gh-text">
                  <Body text={i.text} />
                  {i.code && <code>{i.code}</code>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sy-rail" aria-hidden>
        <span className="sy-rail-line" />
        {flying.map((i) => (
          <span key={i.at} className={`sy-packet ${i.from === "gh" ? "to-wm" : "to-gh"}`} style={{ animationDuration: `${HOP}ms` }}>
            <Avatar i={i} size={16} />
          </span>
        ))}
        <span className="sy-rail-tag">two-way sync</span>
      </div>

      <div className="sy-panel wm">
        <div className="sy-bar">
          <img src="/brand/watermelon-64.png" alt="" width={16} height={16} />
          <span>
            <b>#170</b> · Conversation
          </span>
          <span className="sy-live">
            <i /> synced
          </span>
        </div>
        <div className="sy-chat">
          {ITEMS.filter((i) => shown(i, "wm", t)).map((i) => {
            const mine = i.who === "nihal";
            return (
              <div key={i.at} className={`sy-msg pop ${mine ? "mine" : ""}`}>
                {!mine && <Avatar i={i} size={20} />}
                <div className="sy-bubble">
                  {!mine && <b>{i.who}</b>}
                  <span>
                    <Body text={i.text} />
                  </span>
                  {i.code && <code>{i.code}</code>}
                  {i.from === "gh" && !i.agent && <small>from GitHub</small>}
                </div>
              </div>
            );
          })}
        </div>
        <div className="sy-input">
          <span>Reply on #170…</span>
          <span className="sy-send">↑</span>
        </div>
      </div>
    </div>
  );
}
