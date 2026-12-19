import { PixelField } from "./pixel-field";

/** The desktop app's dithered sky as a card backdrop. Light dots on dark surfaces, dark dots on light ones. */
export function Dither({ tone = "dark", cell = 3 }: { tone?: "dark" | "light"; cell?: number }) {
  return (
    <div className={`dither ${tone}`} aria-hidden>
      <PixelField cell={cell} ink={tone === "dark" ? 236 : 18} />
    </div>
  );
}
