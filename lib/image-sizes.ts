/**
 * `sizes` hints for the responsive photography.
 *
 * These describe the slot each image occupies at the original stylesheet's
 * breakpoints (640px / 900px / 1080px / 1280px) so the browser can pick an
 * appropriately sized candidate. They affect bytes downloaded only — never
 * layout, cropping or appearance.
 */
export const SIZES = {
  /** 4-up grid → 2-up under 1080px → 1-up under 640px. */
  quarter: "(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 25vw",
  /** 3-up grid → 2-up under 1080px → 1-up under 900/640px. */
  third: "(max-width: 900px) 100vw, (max-width: 1080px) 50vw, 33vw",
  /** Half-width split layouts that stack to full width under 1080px. */
  half: "(max-width: 1080px) 100vw, 50vw",
  /** Smaller collage tiles inside a half-width column. */
  collageTile: "(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 30vw",
  /** Full-bleed / near-full-bleed media. */
  full: "100vw",
} as const;
