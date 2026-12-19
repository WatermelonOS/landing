"use client";

import { useEffect, useRef } from "react";

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

function hash(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.15;
const ridge = (u: number, seed: number, base: number, amp: number) => base - amp * (fbm(u * 3.2 + seed, seed) * 0.8 + noise(u * 14 + seed, seed) * 0.2);

export type FieldVariant = "sky" | "fade" | "clouds";

/**
 * Ordered dithering drawn at 1/cell resolution. `sky` is the desktop app's clouds over two ridge lines,
 * `fade` a ramp that thickens toward the bottom, `clouds` the drifting clouds alone.
 */
export function PixelField({ cell = 3, ink = 236, variant = "sky" }: { cell?: number; ink?: number; variant?: FieldVariant }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let img: ImageData | null = null;
    let raf = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.ceil(r.width / cell));
      h = Math.max(1, Math.ceil(r.height / cell));
      canvas.width = w;
      canvas.height = h;
      img = ctx.createImageData(w, h);
    };

    const draw = (t: number) => {
      if (!img) return;
      const soft = 40;
      const strong = 92;
      const data = img.data;
      if (variant !== "sky") {
        for (let y = 0; y < h; y++) {
          const v = y / h;
          for (let x = 0; x < w; x++) {
            let f: number;
            if (variant === "fade") f = Math.pow(v, 1.6) * 0.5 + (fbm(x * 0.03 + t * 0.04, y * 0.06 - t * 0.02) - 0.5) * 0.35;
            else f = Math.max(0, fbm(x * 0.022 + t * 0.035, y * 0.045 - t * 0.01) - 0.44) * 1.7;
            const i = (y * w + x) * 4;
            data[i] = data[i + 1] = data[i + 2] = ink;
            data[i + 3] = f > BAYER[(y & 7) * 8 + (x & 7)] ? (f > 0.66 ? strong * 0.8 : soft) : 0;
          }
        }
        ctx.putImageData(img, 0, 0);
        return;
      }
      const far = new Float32Array(w);
      const near = new Float32Array(w);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        far[x] = ridge(u + t * 0.004, 3.7, 0.9, 0.13);
        near[x] = ridge(u + t * 0.009, 11.2, 0.985, 0.09);
      }
      for (let y = 0; y < h; y++) {
        const v = y / h;
        for (let x = 0; x < w; x++) {
          const u = x / w;
          const du = u - 0.5;
          const dv = v - 0.2;
          let f = Math.exp(-(du * du) / 0.06 - (dv * dv) / 0.03) * 0.3;
          const cl = fbm(x * 0.02 + t * 0.03, y * 0.032 - t * 0.008);
          f += Math.max(0, cl - 0.54) * 1.25 * (1 - v * 0.6);
          let a = 0;
          if (v > near[x]) f = 0.32 + (v - near[x]) * 1.4;
          else if (v > far[x]) f = Math.max(f * 0.4, 0.16 + (v - far[x]) * 0.6);
          if (Math.abs(v - near[x]) < 0.6 / h || Math.abs(v - far[x]) < 0.6 / h) a = strong;
          else if (v < far[x] && hash(x, y) > 0.9975) a = Math.sin(t * 2 + hash(y, x) * 40) > 0 ? strong : soft;
          else if (f > BAYER[(y & 7) * 8 + (x & 7)]) a = f > 0.62 ? strong * 0.8 : soft;
          const i = (y * w + x) * 4;
          data[i] = data[i + 1] = data[i + 2] = ink;
          data[i + 3] = a;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 90 || document.hidden || !visible) return;
      last = now;
      draw(now / 1000);
    };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      draw(last / 1000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [cell, ink, variant]);

  return <canvas ref={ref} className="pixel-field" />;
}
