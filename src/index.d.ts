// Types for @apparatus/ui-kit (the sources are plain JS so the dock can load them without a build).

/** A component instance: its root element and a way to update it with new props. */
export interface Instance<P = Record<string, unknown>> {
  el: HTMLElement;
  set(props: Partial<P>): Instance<P>;
  readonly props: P;
}

/** A component factory; `defaults` lists every prop it accepts. */
export interface Factory<P = Record<string, unknown>> {
  (props?: Partial<P>): Instance<P>;
  defaults: P;
}

export function style(id: string, css: string): void;
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K];
export function component<P extends Record<string, unknown>>(defaults: P, build: (props: P) => { el: HTMLElement; update(props: P): void }): Factory<P>;

export const atoms: Record<"Icon" | "Button" | "Eyebrow" | "Readout" | "DueBadge" | "SessionDots" | "ProgressRing", Factory>;
export const molecules: Record<
  "ClockFace" | "TaskRow" | "TimerReadout" | "ButtonGroup" | "TransportControls" | "TrackInfo" | "WeatherSummary" | "EventSummary" | "StatusLine" | "VoicePrompt",
  Factory
>;

export { TOKENS, baseCss } from "./themes/tokens.js";
export { PALETTES, paletteById, paletteCss, applyTheme } from "./themes/palettes.js";
export type { Palette } from "./themes/palettes.js";
export { defineElement, defineKitElements, kebab } from "./elements.js";
export const version: string;
