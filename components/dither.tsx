import { PixelField, type FieldVariant } from "./pixel-field";

/** A dithered card backdrop. Light dots on dark surfaces, dark dots on light ones. */
export function Dither({ tone = "dark", cell = 3, variant = "sky" }: { tone?: "dark" | "light"; cell?: number; variant?: FieldVariant }) {
  return (
    <div className={`dither ${tone}`} aria-hidden>
      <PixelField cell={cell} ink={tone === "dark" ? 236 : 18} variant={variant} />
    </div>
  );
}
