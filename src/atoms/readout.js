/*
 * Atom: Readout. A large number with tabular digits: the clock, a countdown, a temperature.
 *   props: { text, size: "clock" | "timer" | "temp", render?(el, text) -> boolean }
 * `render` lets a theme draw the text itself (dot matrix clock); return false to fall back to text.
 * Renders only when text or renderer changed, so calling set() every second is cheap.
 */
import { style, el, component } from "../kit.js";

style("readout", `
  .ui-readout { line-height: 1; font-variant-numeric: tabular-nums; }
  .ui-readout--clock { font-family: var(--font-time); font-size: calc(24 * var(--ui-unit, 1vmin)); font-weight: var(--time-weight); letter-spacing: var(--time-spacing); }
  .ui-readout--timer { font-size: calc(9 * var(--ui-unit, 1vmin)); font-weight: 300; }
  .ui-readout--temp { font-size: calc(7 * var(--ui-unit, 1vmin)); font-weight: 300; }
  @media (orientation: portrait) { .ui-readout--clock { font-size: calc(26 * var(--ui-unit, 1vmin)); } }
`);

const PART = { clock: "time", timer: "time", temp: "temp" }; // part class the themes know

export const Readout = component({ text: "", size: "timer", render: null }, (p0) => {
  const size = PART[p0.size] ? p0.size : "timer";
  const node = el("div", `ui-readout ui-readout--${size} ${PART[size]}`);
  let lastText = null;
  let lastRender = null;
  return {
    el: node,
    update(p) {
      const text = String(p.text);
      if (text === lastText && p.render === lastRender) return;
      lastText = text;
      lastRender = p.render;
      node.setAttribute("aria-label", text);
      if (!(typeof p.render === "function" && p.render(node, text))) node.textContent = text;
    },
  };
});
