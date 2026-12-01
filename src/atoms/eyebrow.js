/*
 * Atom: Eyebrow. A small uppercase caption above content.
 *   props: { text, variant: "section" | "meta" }
 *   section  list heading, an <h2> (tasks: "Upcoming · 6 open")
 *   meta     a time or context line (calendar: "in 40 min")
 */
import { style, el, component } from "../kit.js";

style("eyebrow", `
  h2.ui-eyebrow { flex: none; font-size: calc(3.4 * var(--ui-unit, 1vmin)); font-weight: 500; opacity: 0.55; margin: 0 0 calc(2.4 * var(--ui-unit, 1vmin)); text-transform: uppercase; letter-spacing: 0.12em; }
  div.ui-eyebrow { font-size: calc(3 * var(--ui-unit, 1vmin)); letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.6; }
`);

export const Eyebrow = function (props) {
  const variant = props && props.variant === "meta" ? "meta" : "section";
  const make = component({ text: "", variant }, () => {
    const node = el(variant === "meta" ? "div" : "h2", variant === "meta" ? "ui-eyebrow when" : "ui-eyebrow");
    return {
      el: node,
      update(p) {
        node.textContent = p.text;
      },
    };
  });
  return make(props);
};

/** Props the custom-element adapter (elements.js) maps to attributes; Eyebrow is not a plain component(). */
Eyebrow.defaults = { text: "", variant: "section" };
