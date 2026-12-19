"use client";

import { useEffect, useRef, useState } from "react";
import { TARGETS, VERSION, type Os, type Target } from "@/lib/site";
import { Mark } from "./marks";

const OS_NAME: Record<Os, string> = { windows: "Windows", mac: "macOS", linux: "Linux" };

function detect(): Os {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = (nav.userAgentData?.platform || navigator.platform || navigator.userAgent).toLowerCase();
  if (p.includes("win")) return "windows";
  if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "mac";
  return "linux";
}

function primaryFor(os: Os): Target {
  if (os === "linux" && /ubuntu|debian/i.test(navigator.userAgent)) return TARGETS.find((t) => t.id === "deb")!;
  if (os === "linux" && /fedora|red hat/i.test(navigator.userAgent)) return TARGETS.find((t) => t.id === "rpm")!;
  if (os === "linux") return TARGETS.find((t) => t.id === "appimage")!;
  return TARGETS.find((t) => t.os === os)!;
}

export function DownloadButton({ align = "left" }: { align?: "left" | "right" }) {
  const [os, setOs] = useState<Os>("mac");
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => setOs(detect()), []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const main = primaryFor(os);
  const groups: Os[] = ["mac", "windows", "linux"];

  return (
    <div className={`dl ${open ? "open" : ""} ${align}`} ref={wrap}>
      <a className="btn btn-ink btn-lg dl-main" href={main.href}>
        <Mark name={main.mark === "ubuntu" || main.mark === "fedora" || main.mark === "appimage" ? "linux" : main.mark} size={16} />
        Download for {OS_NAME[os]}
      </a>
      <button type="button" className="btn btn-ink btn-lg dl-more" aria-expanded={open} aria-label="More downloads" onClick={() => setOpen((v) => !v)}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path d="m3 4.5 3 3 3-3" />
        </svg>
      </button>
      <div className="dl-menu" role="menu">
        {groups.map((g) => (
          <div key={g} className="dl-group">
            <div className="dl-group-h">{OS_NAME[g]}</div>
            {TARGETS.filter((t) => t.os === g).map((t) => (
              <a key={t.id} role="menuitem" className={`dl-item ${t.id === main.id ? "rec" : ""}`} href={t.href} onClick={() => setOpen(false)}>
                <span className="dl-ic">
                  <Mark name={t.mark} size={15} />
                </span>
                <span className="dl-tx">
                  <b>{t.label}</b>
                  <small>{t.detail}</small>
                </span>
                {t.id === main.id && <span className="dl-rec">For you</span>}
              </a>
            ))}
          </div>
        ))}
        <div className="dl-foot">
          v{VERSION} · <a href="#download">All downloads and checksums</a>
        </div>
      </div>
    </div>
  );
}
