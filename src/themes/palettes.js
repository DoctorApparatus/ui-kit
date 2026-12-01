/*
 * Theme palettes shared by the dock and the desktop shell: values for the tokens in tokens.js.
 * A palette only sets colours, fonts and number styling. Layout tweaks that belong to one app
 * (e.g. the dock's left-aligned clock in "business") stay in that app's theme files.
 *
 *   id, name   html[data-theme="<id>"] selects it
 *   vars       the tokens for the day
 *   night      optional: tokens for html.night (the dock's night-dim hours)
 *   photoProof optional: also wins over the dock's html.has-photos text colours (night red)
 *   origin     which app the palette came from, for the docs
 */

import { style } from "../kit.js";

export const PALETTES = [
  {
    id: "classic",
    name: "Classic",
    origin: "dockapp",
    vars: {
      "--bg": "#0f1220",
      "--fg": "#efeae0",
      "--line": "rgba(239,234,224,0.13)",
      "--line-strong": "rgba(239,234,224,0.28)",
      "--late": "#ff7a70",
      "--ok": "#5cc795",
      "--focus": "#f0b35a",
      "--break": "#5cc795",
      "--on-tone": "#1a1204",
      "--font": '"Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      "--font-time": '"Instrument Sans", "Figtree", system-ui, sans-serif',
      "--time-weight": "400",
      "--time-spacing": "-0.04em",
    },
  },
  {
    id: "business",
    name: "Business",
    origin: "dockapp",
    vars: {
      "--bg": "#0a0e14",
      "--fg": "#e9eef5",
      "--line": "rgba(150,175,210,0.2)",
      "--line-strong": "rgba(150,175,210,0.4)",
      "--late": "#f2b45c",
      "--ok": "#6fd3a0",
      "--focus": "#6ea8ff",
      "--break": "#6fd3a0",
      "--on-tone": "#06101f",
      "--font": '"Inter", "Roboto", "Segoe UI", system-ui, sans-serif',
      "--time-weight": "500",
      "--time-spacing": "-0.025em",
    },
  },
  {
    id: "dotmatrix",
    name: "Dot matrix",
    origin: "dockapp",
    vars: {
      "--bg": "#000",
      "--fg": "#ffffff",
      "--line": "rgba(255,255,255,0.38)",
      "--line-strong": "rgba(255,255,255,0.7)",
      "--late": "#ff3b30",
      "--ok": "#ffffff",
      "--focus": "#ff3b30",
      "--break": "#ffffff",
      "--on-tone": "#000",
      "--font": 'ui-monospace, "SF Mono", "Roboto Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace',
    },
  },
  {
    id: "cream",
    name: "Cream & green",
    origin: "dockapp",
    vars: {
      "--bg": "#f3ecda",
      "--fg": "#24402f",
      "--line": "rgba(36,64,47,0.18)",
      "--line-strong": "rgba(36,64,47,0.42)",
      "--card": "rgba(36,64,47,0.075)",
      "--late": "#b04a31",
      "--ok": "#3d7a4d",
      "--focus": "#b04a31",
      "--break": "#3d7a4d",
      "--on-tone": "#fbf6e8",
      "--font-time": '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Noto Serif", serif',
      "--time-weight": "400",
      "--time-spacing": "0",
    },
    night: {
      "--bg": "#0f1b15",
      "--fg": "#e9e2cc",
      "--line": "rgba(233,226,204,0.18)",
      "--line-strong": "rgba(233,226,204,0.4)",
      "--card": "rgba(233,226,204,0.08)",
      "--late": "#ee9a7e",
      "--ok": "#8fc59a",
      "--focus": "#ee9a7e",
      "--break": "#8fc59a",
      "--on-tone": "#0f1b15",
    },
  },
  {
    id: "testchamber",
    name: "Test chamber",
    origin: "dockapp",
    vars: {
      "--bg": "#e9ecee",
      "--fg": "#1f2326",
      "--line": "rgba(31,35,38,0.18)",
      "--line-strong": "rgba(31,35,38,0.45)",
      "--card": "rgba(31,35,38,0.06)",
      "--late": "#b3260e",
      "--ok": "#2f7d4f",
      "--focus": "#c2500a",
      "--break": "#2f7d4f",
      "--on-tone": "#ffffff",
      "--font": '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif',
      "--time-weight": "300",
      "--time-spacing": "-0.02em",
    },
    night: {
      "--bg": "#14171a",
      "--fg": "#e8eaec",
      "--line": "rgba(232,234,236,0.16)",
      "--line-strong": "rgba(232,234,236,0.38)",
      "--card": "rgba(232,234,236,0.07)",
      "--late": "#ff6a4d",
      "--ok": "#6fcf97",
      "--focus": "#ff8a1f",
      "--break": "#6fcf97",
      "--on-tone": "#1a0d02",
    },
  },
  {
    id: "nightred",
    name: "Night red",
    origin: "dockapp",
    photoProof: true,
    vars: {
      "--bg": "#000000",
      "--fg": "#c8281c",
      "--line": "rgba(200,40,28,0.28)",
      "--line-strong": "rgba(200,40,28,0.5)",
      "--card": "rgba(200,40,28,0.08)",
      "--late": "#ff5040",
      "--ok": "#9a2218",
      "--focus": "#ff5040",
      "--break": "#9a2218",
      "--on-tone": "#000000",
      "--time-weight": "200",
      "--dim": "0.8",
    },
  },
  {
    id: "clinical",
    name: "Clinical",
    origin: "desktop-shell",
    vars: {
      "--bg": "#f3f2ed",
      "--fg": "#1c1d1f",
      "--muted": "#75777a",
      "--card": "#e6e4dc",
      "--line": "#cfccc3",
      "--line-strong": "rgba(28,29,31,0.45)",
      "--late": "#d6453d",
      "--ok": "#2f7d4f",
      "--focus": "#ff8a00",
      "--info": "#1ea7ff",
      "--break": "#1ea7ff",
      "--on-tone": "#1c1d1f",
      "--radius": "2px",
      "--font": '"Univers Condensed", "DIN Condensed", "Barlow Condensed", "Roboto Condensed", "Arial Narrow", system-ui, sans-serif',
      "--time-weight": "700",
      "--time-spacing": "0.02em",
    },
  },
];

export const paletteById = (id) => PALETTES.find((p) => p.id === id) || null;

const block = (selector, vars) =>
  `${selector} {\n${Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n")}\n}\n`;

/** CSS for one palette (or all), scoped to html[data-theme="<id>"] (and .night for night tokens). */
export function paletteCss(id) {
  const list = id ? [paletteById(id)].filter(Boolean) : PALETTES;
  return list
    .map((p) => {
      const sel = `html[data-theme="${p.id}"]`;
      const day = p.photoProof ? `${sel}, html.has-photos[data-theme="${p.id}"]:root` : sel;
      return block(day, p.vars) + (p.night ? block(`${sel}.night`, p.night) : "");
    })
    .join("");
}

/**
 * Selects a palette for the page: adds the palette CSS once and sets data-theme (and the night
 * class when asked). Unknown ids fall back to `fallback`. Returns the id used.
 */
export function applyTheme(id, { night, fallback = "classic", root = globalThis.document?.documentElement } = {}) {
  const used = paletteById(id) ? id : fallback;
  style("palettes", paletteCss());
  if (root) {
    root.dataset.theme = used;
    if (night !== undefined) root.classList.toggle("night", !!night);
  }
  return used;
}
