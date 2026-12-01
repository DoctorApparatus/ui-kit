/*
 * Atom: SessionDots. Completed focus sessions as dots (●●●), or ●×12 above five.
 *   props: { count }   Hidden when count is 0.
 */
import { style, el, component } from "../kit.js";

style("session-dots", `
  span.ui-dots.sess { flex: none; font-size: calc(2.6 * var(--ui-unit, 1vmin)); letter-spacing: 0.2em; color: var(--focus); }
`);

export const SessionDots = component({ count: 0 }, () => {
  const node = el("span", "ui-dots sess");
  return {
    el: node,
    update(p) {
      const n = Math.max(0, Math.floor(Number(p.count) || 0));
      node.hidden = n === 0;
      node.textContent = n <= 5 ? "●".repeat(n) : `●×${n}`;
      node.title = `${n} focus session${n === 1 ? "" : "s"}`;
    },
  };
});
