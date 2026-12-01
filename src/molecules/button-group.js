/*
 * Molecule: ButtonGroup. A row of buttons.
 *   props: { buttons: [Button props] }   The list may change length; existing buttons are reused.
 *   atoms: Button
 */
import { style, el, component } from "../kit.js";
import { Button } from "../atoms/button.js";

style("button-group", `
  .ui-button-group { flex: none; display: flex; gap: calc(1.6 * var(--ui-unit, 1vmin)); }
`);

export const ButtonGroup = component({ buttons: [] }, () => {
  const root = el("div", "ui-button-group btns");
  let items = [];
  return {
    el: root,
    update(p) {
      const list = Array.isArray(p.buttons) ? p.buttons : [];
      if (items.length !== list.length) {
        items = list.map((b) => Button(b));
        root.replaceChildren(...items.map((b) => b.el));
      } else {
        list.forEach((b, i) => items[i].set(b));
      }
    },
  };
});
