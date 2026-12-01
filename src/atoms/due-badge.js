/*
 * Atom: DueBadge. When a task is due, coloured by urgency.
 *   props: { text, tone: "" | "late" | "today" }
 */
import { style, el, component } from "../kit.js";

style("due-badge", `
  span.ui-due.due { flex: none; font-size: calc(3.2 * var(--ui-unit, 1vmin)); opacity: 0.6; }
  span.ui-due.due.late { color: var(--late); opacity: 1; }
  span.ui-due.due.today { opacity: 1; }
`);

export const DueBadge = component({ text: "", tone: "" }, () => {
  const node = el("span");
  return {
    el: node,
    update(p) {
      const tone = p.tone === "late" || p.tone === "today" ? ` ${p.tone}` : "";
      node.className = `ui-due due${tone}`;
      node.textContent = p.text;
    },
  };
});
