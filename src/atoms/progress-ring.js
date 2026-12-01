/*
 * Atom: ProgressRing. A circular progress arc.
 *   props: { value: 0..1 }   Colour: var(--tone), else var(--focus). Size it from the outside.
 */
import { style, el, component } from "../kit.js";

style("progress-ring", `
  .ui-ring { flex: none; width: calc(15 * var(--ui-unit, 1vmin)); height: calc(15 * var(--ui-unit, 1vmin)); }
  .ui-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
  .ui-ring circle { fill: none; stroke-width: 3.2; }
  .ui-ring .bg { stroke: var(--line); }
  .ui-ring .fg { stroke: var(--tone, var(--focus)); stroke-linecap: round; transition: stroke-dasharray 1s linear; }
`);

export const ProgressRing = component({ value: 0 }, () => {
  const node = el("div", "ui-ring ring");
  node.innerHTML = `<svg viewBox="0 0 36 36" aria-hidden="true">
    <circle class="bg" cx="18" cy="18" r="15.9155"></circle>
    <circle class="fg" cx="18" cy="18" r="15.9155" pathLength="100" stroke-dasharray="0 100"></circle>
  </svg>`;
  const fg = node.querySelector(".fg");
  return {
    el: node,
    update(p) {
      const v = Math.min(1, Math.max(0, Number(p.value) || 0));
      fg.setAttribute("stroke-dasharray", `${(v * 100).toFixed(2)} 100`);
    },
  };
});
