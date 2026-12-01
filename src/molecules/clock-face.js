/*
 * Molecule: ClockFace. Big time, the date under it and a power line.
 *   props: { time, date, power, render?(el, text) -> boolean }   (render: a theme's clock renderer)
 *   atoms: Readout
 */
import { style, el, component } from "../kit.js";
import { Readout } from "../atoms/readout.js";

style("clock-face", `
  .ui-clock .date { font-family: var(--font-time); font-size: calc(4.2 * var(--ui-unit, 1vmin)); opacity: 0.65; margin-top: calc(2 * var(--ui-unit, 1vmin)); }
  .ui-clock .power { font-size: calc(3.6 * var(--ui-unit, 1vmin)); opacity: 0.55; margin-top: calc(4 * var(--ui-unit, 1vmin)); }
`);

export const ClockFace = component({ time: "--:--", date: "", power: "", render: null }, () => {
  const root = el("div", "ui-clock");
  const time = Readout({ size: "clock", text: "--:--" });
  const date = el("div", "date");
  const power = el("div", "power");
  root.append(time.el, date, power);
  return {
    el: root,
    update(p) {
      time.set({ text: p.time, render: p.render });
      date.textContent = p.date;
      power.textContent = p.power;
    },
  };
});
