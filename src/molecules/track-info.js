/*
 * Molecule: TrackInfo. Title and a muted subtitle, both cut with an ellipsis.
 *   props: { title, subtitle }
 */
import { style, el, component } from "../kit.js";

style("track-info", `
  .ui-track { flex: 1; min-width: 0; }
  .ui-track .title { font-size: calc(4.4 * var(--ui-unit, 1vmin)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ui-track .sub { font-size: calc(3 * var(--ui-unit, 1vmin)); opacity: 0.55; margin-top: calc(0.6 * var(--ui-unit, 1vmin)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ui-track .sub:empty { display: none; }
`);

export const TrackInfo = component({ title: "", subtitle: "" }, () => {
  const root = el("div", "ui-track info");
  const title = el("div", "title");
  const sub = el("div", "sub");
  root.append(title, sub);
  return {
    el: root,
    update(p) {
      title.textContent = p.title; // textContent: metadata comes from other apps
      sub.textContent = p.subtitle;
    },
  };
});
