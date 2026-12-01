/*
 * Molecule: TimerReadout. Countdown, the phase under it and an optional task line.
 *   props: { time, label, task, taskHint }   task: shown in the tone colour; taskHint: shown muted
 *   atoms: Readout
 */
import { style, el, component } from "../kit.js";
import { Readout } from "../atoms/readout.js";

style("timer-readout", `
  .ui-timer { flex: 1; min-width: 0; }
  .ui-timer .label { font-size: calc(3.2 * var(--ui-unit, 1vmin)); opacity: 0.6; margin-top: calc(0.8 * var(--ui-unit, 1vmin)); }
  .ui-timer .task { font-size: calc(3.4 * var(--ui-unit, 1vmin)); margin-top: calc(0.6 * var(--ui-unit, 1vmin)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--tone, var(--focus)); }
  .ui-timer .task.hint { color: inherit; opacity: 0.5; }
`);

export const TimerReadout = component({ time: "00:00", label: "", task: "", taskHint: "" }, () => {
  const root = el("div", "ui-timer main");
  const time = Readout({ size: "timer" });
  const label = el("div", "label");
  const task = el("div", "task");
  root.append(time.el, label, task);
  return {
    el: root,
    update(p) {
      time.set({ text: p.time });
      label.textContent = p.label;
      const text = p.task || p.taskHint || "";
      task.hidden = !text;
      task.classList.toggle("hint", !p.task && !!p.taskHint);
      task.textContent = text; // textContent: task titles are user input
    },
  };
});
