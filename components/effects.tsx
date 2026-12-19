"use client";

import Lenis from "lenis";
import { useEffect, useSyncExternalStore } from "react";

export function Effects() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let frame = 0;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.14 });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -80 });
      else if (target === 0) scrollTo({ top: 0 });
      else target.scrollIntoView();
    };
    document.addEventListener("click", onClick);

    const root = document.documentElement;
    const header = document.querySelector(".nav");
    const thumb = document.querySelector<HTMLElement>(".scroll-thumb");
    let idle = 0;
    const onScroll = () => {
      header?.classList.toggle("floating", scrollY > 24);
      root.style.setProperty("--hero-p", Math.min(1, scrollY / (innerHeight * 0.7)).toFixed(3));
      if (!thumb) return;
      const vh = innerHeight;
      const th = Math.max(40, (vh * vh) / root.scrollHeight);
      const max = root.scrollHeight - vh;
      thumb.style.setProperty("--th", `${th.toFixed(0)}px`);
      thumb.style.setProperty("--ty", `${(max > 0 ? (scrollY / max) * (vh - th) : 0).toFixed(1)}px`);
      thumb.classList.add("on");
      clearTimeout(idle);
      idle = window.setTimeout(() => thumb.classList.remove("on"), 900);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      document.removeEventListener("click", onClick);
      removeEventListener("scroll", onScroll);
      clearTimeout(idle);
      io.disconnect();
    };
  }, []);
  return <div className="scroll-thumb" aria-hidden />;
}

type Theme = "light" | "dark";
const listeners = new Set<() => void>();
const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => "light" as Theme,
  );
  const flip = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("wm-theme", next);
    } catch {}
    listeners.forEach((l) => l());
  };
  return (
    <button type="button" className="icon-btn" onClick={flip} aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}>
      {theme === "light" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}

export const themeScript = `try{var t=localStorage.getItem("wm-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;
