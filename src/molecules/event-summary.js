/*
 * Molecule: EventSummary. When, what and where of one calendar event.
 *   props: { when, title, location }   location is hidden when empty
 *   atoms: Eyebrow (meta)
 */
import { style, el, component } from "../kit.js";
import { Eyebrow } from "../atoms/eyebrow.js";

style("event-summary", `
  .ui-event .title { font-size: calc(5 * var(--ui-unit, 1vmin)); font-weight: 300; line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .ui-event .where { font-size: calc(3 * var(--ui-unit, 1vmin)); opacity: 0.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`);

export const EventSummary = component({ when: "", title: "", location: "" }, () => {
  const root = el("div", "ui-event");
  const when = Eyebrow({ variant: "meta" });
  const title = el("div", "title");
  const where = el("div", "where");
  root.append(when.el, title, where);
  return {
    el: root,
    update(p) {
      when.set({ text: p.when });
      title.textContent = p.title; // textContent: event titles are user input
      where.textContent = p.location;
      where.hidden = !p.location;
    },
  };
});
