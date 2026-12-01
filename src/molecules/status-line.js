/*
 * Molecule: StatusLine. A muted info line and an optional alert under it.
 *   props: { line, alert }   each part is hidden when empty
 */
import { style, el, component } from "../kit.js";

style("status-line", `
  .ui-status .line { font-size: calc(3.4 * var(--ui-unit, 1vmin)); opacity: 0.6; font-variant-numeric: tabular-nums; }
  .ui-status .alert { font-size: calc(3.6 * var(--ui-unit, 1vmin)); color: var(--late); margin-top: calc(0.8 * var(--ui-unit, 1vmin)); }
`);

export const StatusLine = component({ line: "", alert: "" }, () => {
  const root = el("div", "ui-status");
  const line = el("div", "line");
  const alert = el("div", "alert");
  root.append(line, alert);
  return {
    el: root,
    update(p) {
      line.textContent = p.line;
      line.hidden = !p.line;
      alert.textContent = p.alert;
      alert.hidden = !p.alert;
    },
  };
});
