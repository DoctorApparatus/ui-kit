/*
 * Molecule: TaskRow. One task: title, focus sessions and when it is due.
 *   props: { title, due: { text, tone }, sessions, id?, focused? }
 *   With an `id` the row is tappable (data-id, picked up by the tasks widget to focus the task).
 *   atoms: SessionDots, DueBadge
 */
import { style, el, component } from "../kit.js";
import { DueBadge } from "../atoms/due-badge.js";
import { SessionDots } from "../atoms/session-dots.js";

style("task-row", `
  li.ui-task-row { display: flex; align-items: baseline; gap: calc(2 * var(--ui-unit, 1vmin)); font-size: calc(4.4 * var(--ui-unit, 1vmin)); padding: calc(1.4 * var(--ui-unit, 1vmin)) 0; border-top: 1px solid var(--line); }
  li.ui-task-row .t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li.ui-task-row[data-id] { cursor: pointer; }
  li.ui-task-row.focus { font-weight: 600; box-shadow: inset calc(0.8 * var(--ui-unit, 1vmin)) 0 0 var(--focus); padding-left: calc(2.2 * var(--ui-unit, 1vmin)); }
  ul.ui-task-list { list-style: none; margin: 0; padding: 0; }
  @media (orientation: portrait) { li.ui-task-row { font-size: calc(4.2 * var(--ui-unit, 1vmin)); } }
`);

export const TaskRow = component({ title: "", due: { text: "", tone: "" }, sessions: 0, id: "", focused: false }, () => {
  const li = el("li", "ui-task-row");
  const name = el("span", "t");
  const dots = SessionDots({ count: 0 });
  const due = DueBadge({});
  li.append(name, dots.el, due.el);
  return {
    el: li,
    update(p) {
      name.textContent = p.title; // textContent: task titles are user input
      dots.set({ count: p.sessions });
      due.set(p.due || { text: "", tone: "" });
      if (p.id) {
        li.dataset.id = String(p.id);
        li.dataset.title = p.title;
        li.dataset.noExit = ""; // tapping tasks must not count towards double-tap-to-exit
      } else {
        delete li.dataset.id;
        delete li.dataset.title;
        delete li.dataset.noExit;
      }
      li.classList.toggle("focus", !!p.focused);
    },
  };
});
