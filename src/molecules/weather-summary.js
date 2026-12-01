/*
 * Molecule: WeatherSummary. Icon, temperature and a condition line.
 *   props: { icon, temp, meta, stale }   stale: an old forecast, shown faded
 *   Horizontal alignment follows the parent's justify-content (themes align it left).
 *   atoms: Icon, Readout
 */
import { style, el, component } from "../kit.js";
import { Icon } from "../atoms/icon.js";
import { Readout } from "../atoms/readout.js";

style("weather-summary", `
  .ui-weather { display: flex; align-items: center; justify-content: inherit; gap: calc(2.4 * var(--ui-unit, 1vmin)); }
  .ui-weather svg.ui-icon { flex: none; width: calc(7 * var(--ui-unit, 1vmin)); height: calc(7 * var(--ui-unit, 1vmin)); opacity: 0.85; }
  .ui-weather .meta { font-size: calc(3.4 * var(--ui-unit, 1vmin)); opacity: 0.6; line-height: 1.25; }
  .ui-weather.stale { opacity: 0.5; }
`);

export const WeatherSummary = component({ icon: "cloud", temp: "", meta: "", stale: false }, () => {
  const root = el("div", "ui-weather");
  const icon = Icon({ variant: "line" });
  const temp = Readout({ size: "temp" });
  const meta = el("div", "meta");
  root.append(icon.el, temp.el, meta);
  return {
    el: root,
    update(p) {
      icon.set({ name: p.icon });
      temp.set({ text: p.temp });
      meta.textContent = p.meta;
      root.classList.toggle("stale", !!p.stale);
    },
  };
});
