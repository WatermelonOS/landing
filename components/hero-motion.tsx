"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Mockup } from "./mockup";

const W = 1180;
const H = 720;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Pins the hero while the app window travels from its tilted spot beside the headline to the centre of the screen. */
export function HeroMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const mock = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = section.current!;
      const el = mock.current!;
      const vw = document.documentElement.clientWidth;
      const vh = innerHeight;

      if (vw < 1000) {
        sec.classList.remove("pinned");
        el.style.transform = "";
        el.style.setProperty("--mock-s", String(Math.min(1, (vw - 32) / W)));
        return;
      }
      sec.classList.add("pinned");

      const range = sec.offsetHeight - vh;
      const p = clamp(-sec.getBoundingClientRect().top / range);
      const e = ease(clamp(p / 0.85));

      const h1 = sec.querySelector<HTMLElement>(".hero-copy h1");
      const startY = h1 ? h1.offsetTop + h1.offsetHeight + 46 : vh * 0.42;
      const s0 = Math.min(0.8, (vw * 0.6) / W);
      const x0 = Math.max(600, vw * 0.47);

      const s1 = Math.min((vw - 240) / W, (vh - 170) / H, 1);
      const x1 = (vw - W * s1) / 2;
      const y1 = (vh - H * s1) / 2 + 24;

      const s = mix(s0, s1, e);
      el.style.transform = `translate(${mix(x0, x1, e).toFixed(1)}px, ${mix(startY, y1, e).toFixed(1)}px) scale(${s.toFixed(4)}) perspective(2400px) rotateY(${mix(-15, 0, e).toFixed(2)}deg) rotateX(${mix(6, 0, e).toFixed(2)}deg)`;
      pin.current!.style.setProperty("--hp", e.toFixed(3));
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
      <div className="hero-pin" ref={pin}>
        {children}
        <div className="hero-mock" ref={mock}>
          <Mockup />
        </div>
      </div>
    </section>
  );
}
