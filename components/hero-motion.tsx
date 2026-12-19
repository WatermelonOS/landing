"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Mockup } from "./mockup";

const W = 1180;
const H = 720;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/**
 * Pins the hero while the app window travels from its tilted spot beside the headline to the centre of the sky card.
 * Everything is measured against the card, so the window never leaves it.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const mock = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = section.current!;
      const box = card.current!;
      const el = mock.current!;
      const vw = document.documentElement.clientWidth;
      const vh = innerHeight;

      if (vw < 1024 || vh < 640) {
        sec.classList.remove("pinned");
        el.style.transform = "";
        box.style.removeProperty("--hp");
        el.style.setProperty("--mock-s", String(Math.min(1, (box.clientWidth - (vw < 600 ? 32 : 64)) / W)));
        return;
      }
      sec.classList.add("pinned");

      const cw = box.clientWidth;
      const ch = box.clientHeight;
      const p = clamp(-sec.getBoundingClientRect().top / (sec.offsetHeight - vh));
      const e = ease(clamp(p / 0.85));

      const top = 84;
      const s1 = Math.min((cw - 200) / W, (ch - top - 40) / H, 0.86);
      const x1 = (cw - W * s1) / 2;
      const y1 = top + (ch - top - 40 - H * s1) / 2;

      const copy = box.querySelector<HTMLElement>(".hero-copy")!;
      const h1 = copy.querySelector("h1")!;
      let textRight = 0;
      for (const c of copy.children as HTMLCollectionOf<HTMLElement>)
        if (c !== h1) textRight = Math.max(textRight, copy.offsetLeft + c.offsetLeft + c.offsetWidth);
      const x = Math.max(textRight + 48, cw * 0.46);
      // The tilt swings the right edge toward the viewer, which renders about 17% wider than the flat window.
      const side = Math.min(0.82, (cw - x - 40) / (W * 1.17));

      let x0 = x;
      let y0 = copy.offsetTop + h1.offsetTop + h1.offsetHeight + 44;
      let s0 = side;
      let ry = -14;
      let rx = 6;
      if (side * W < 560) {
        s0 = s1;
        x0 = x1;
        y0 = copy.offsetTop + copy.offsetHeight + 48;
        ry = 0;
        rx = 16;
      }

      el.style.transform = `translate(${mix(x0, x1, e).toFixed(1)}px, ${mix(y0, y1, e).toFixed(1)}px) scale(${mix(s0, s1, e).toFixed(4)}) perspective(2400px) rotateY(${mix(ry, 0, e).toFixed(2)}deg) rotateX(${mix(rx, 0, e).toFixed(2)}deg)`;
      box.style.setProperty("--hp", e.toFixed(3));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    document.fonts?.ready.then(queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section className="hero" ref={section}>
      <div className="hero-pin">
        <div className="hero-card" ref={card}>
          {children}
          <div className="hero-mock" ref={mock}>
            <Mockup />
          </div>
        </div>
      </div>
    </section>
  );
}
