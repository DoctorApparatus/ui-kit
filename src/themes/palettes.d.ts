export interface Palette {
  id: string;
  name: string;
  /** Where the palette came from ("dockapp", "desktop-shell"). */
  origin?: string;
  /** CSS custom properties, with the leading `--`. */
  vars: Record<string, string>;
  /** Overrides for the `.night` class. */
  night?: Record<string, string>;
  /** Also applies while photos are shown (the red night palette). */
  photoProof?: boolean;
}
export const PALETTES: Palette[];
export function paletteById(id: string): Palette | null;
/** CSS for one palette, or all of them when `id` is omitted. */
export function paletteCss(id?: string): string;
/** Injects the palette CSS once and sets `data-theme` (and `.night`) on the root; returns the id used. */
export function applyTheme(id: string, options?: { night?: boolean; fallback?: string; root?: HTMLElement }): string;
