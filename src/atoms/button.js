/*
 * Atom: Button.
 *   props: { label?, icon?, variant: "outline" | "primary" | "round" | "solid", act?, ariaLabel?, disabled? }
 *   outline  text button with a hairline border (pomodoro Reset / Skip)
 *   primary  filled with the tone colour, var(--tone) or var(--focus) (pomodoro Start)
 *   round    icon-only circle with a hairline border (media previous / next)
 *   solid    icon-only circle filled with the text colour (media play / pause)
 * `act` is written to data-act, which widgets use for click delegation and themes for styling.
 */
import { style, component } from "../kit.js";
import { Icon } from "./icon.js";

// Specificity mirrors the old widget rules, so the classic theme's `html[data-theme] button`
// gradient still applies to outline and round buttons but not to primary and solid ones.
style("button", `
  button.ui-button { min-height: calc(11 * var(--ui-unit, 1vmin)); padding: 0 calc(3 * var(--ui-unit, 1vmin)); font-size: calc(3.4 * var(--ui-unit, 1vmin)); border-radius: calc(2 * var(--ui-unit, 1vmin));
    background: transparent; border: 1px solid var(--line-strong); cursor: pointer; }
  button.ui-button.ui-button--primary { background: var(--tone, var(--focus)); border-color: var(--tone, var(--focus)); color: var(--on-tone); font-weight: 600; }
  button.ui-button--round { width: calc(13 * var(--ui-unit, 1vmin)); height: calc(13 * var(--ui-unit, 1vmin)); min-height: 0; padding: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center;
    background: transparent; border: 1px solid var(--line-strong); cursor: pointer; }
  button.ui-button--round svg.ui-icon { width: 55%; height: 55%; fill: currentColor; }
  button.ui-button.ui-button--solid { background: var(--fg); border-color: var(--fg); color: var(--bg); }
  button.ui-button:disabled { opacity: 0.3; }
`);

export const Button = component({ label: "", icon: "", variant: "outline", act: "", ariaLabel: "", disabled: false }, () => {
  const btn = document.createElement("button");
  btn.type = "button";
  let icon = null;
  return {
    el: btn,
    update(p) {
      const round = p.variant === "round" || p.variant === "solid";
      btn.className = `ui-button ui-button--${p.variant}${round ? " ui-button--round" : ""}${p.variant === "primary" ? " primary" : ""}`;
      if (p.act) btn.dataset.act = p.act;
      else delete btn.dataset.act;
      if (p.ariaLabel) btn.setAttribute("aria-label", p.ariaLabel);
      else btn.removeAttribute("aria-label");
      btn.disabled = !!p.disabled;
      if (p.icon) {
        if (!icon) icon = Icon({ name: p.icon, variant: "solid" });
        else icon.set({ name: p.icon });
        btn.replaceChildren(icon.el);
      } else {
        icon = null;
        btn.textContent = p.label;
      }
    },
  };
});
