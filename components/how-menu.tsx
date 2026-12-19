"use client";

import { useEffect, useId, useRef, useState } from "react";

type Item = { slug: string; title: string; summary: string };
type Group = { group: string; posts: Item[] };

/** "How it works" dropdown. Button + menu, closes on Escape, outside click and navigation. */
export function HowMenu({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <div className="how-menu" ref={root} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className="how-trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
      >
        How it works
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="how-panel" id={id}>
          {groups.map((g) => (
            <div key={g.group} className="how-group">
              <p className="how-group-name">{g.group}</p>
              {g.posts.map((p) => (
                <a key={p.slug} href={`/how-it-works/${p.slug}`} onClick={() => setOpen(false)}>
                  <strong>{p.title}</strong>
                  <span>{p.summary}</span>
                </a>
              ))}
            </div>
          ))}
          <a className="how-all" href="/how-it-works">
            All posts
          </a>
        </div>
      )}
    </div>
  );
}
