import { PALETTES } from "../src/themes/palettes.js";
import { TOKENS } from "../src/themes/tokens.js";
import { UI } from "@ui-kit/host";

/* The shared design tokens and every palette's values, independent of the current theme. */
export default { title: "Foundations/Palettes", parameters: { layout: "fullscreen" } };

const SWATCH = ["--bg", "--fg", "--card", "--line-strong", "--focus", "--info", "--break", "--late", "--ok"];

export const AllPalettes = {
  name: "All palettes",
  render: () => {
    const root = UI.el("div", "sb-frame");
    root.style.cssText = "overflow:auto;justify-content:flex-start;gap:2vmin;height:100vh";
    for (const p of PALETTES) {
      for (const [label, vars] of [["", p.vars], [" · night", p.night]]) {
        if (!vars) continue;
        const v = { ...p.vars, ...vars };
        const card = UI.el("div");
        card.style.cssText = `background:${v["--bg"]};color:${v["--fg"]};font-family:${v["--font"] || "system-ui"};padding:2.4vmin 3vmin;border-radius:1vmin;border:1px solid rgba(128,128,128,.3)`;
        const head = UI.el("div", "", `${p.name}${label}`);
        head.style.cssText = `font-family:${v["--font-time"] || v["--font"] || "system-ui"};font-size:4.4vmin;font-weight:${v["--time-weight"] || 300}`;
        const meta = UI.el("div", "", `data-theme="${p.id}" · from ${p.origin}`);
        meta.style.cssText = "font-size:2.2vmin;opacity:.6;margin:.4vmin 0 1.6vmin";
        const chips = UI.el("div");
        chips.style.cssText = "display:flex;flex-wrap:wrap;gap:1.2vmin";
        for (const t of SWATCH) {
          if (!v[t]) continue;
          const chip = UI.el("div");
          chip.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:.6vmin;font-size:1.8vmin;opacity:.85";
          const dot = UI.el("div");
          dot.style.cssText = `width:6vmin;height:6vmin;border-radius:.6vmin;background:${v[t]};box-shadow:inset 0 0 0 1px rgba(128,128,128,.4)`;
          chip.append(dot, UI.el("span", "", t));
          chips.append(chip);
        }
        card.append(head, meta, chips);
        root.append(card);
      }
    }
    return root;
  },
};

export const Tokens = {
  render: () => {
    const root = UI.el("div", "sb-frame");
    root.style.cssText = "overflow:auto;justify-content:flex-start;height:100vh";
    for (const [name, [value, about]] of Object.entries(TOKENS)) {
      const row = UI.el("div");
      row.style.cssText = "display:grid;grid-template-columns:22vmin 1fr;gap:2vmin;padding:1vmin 0;border-top:1px solid var(--line);font-size:2.6vmin";
      const n = UI.el("code", "", name);
      const d = UI.el("div", "", `${about}. Default: ${value}`);
      d.style.opacity = "0.75";
      row.append(n, d);
      root.append(row);
    }
    return root;
  },
};
