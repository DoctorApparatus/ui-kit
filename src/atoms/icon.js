/*
 * Atom: Icon. One SVG glyph from a fixed set (24x24 grid).
 *   props: { name, variant: "line" | "solid", label? }
 *   line  = stroked outline (weather), solid = filled (media controls)
 * Size it from the outside (width/height); the default is 1em.
 */
import { style, component } from "../kit.js";

const PATHS = {
  // weather (line)
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
  cloud: '<path d="M7 19h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 12.5 3.3 3.3 0 0 0 7 19Z"/>',
  "partly-day": '<circle cx="8" cy="8" r="2.6"/><path d="M8 2.6v1.2M2.6 8h1.2M4.2 4.2l.9.9M11.8 4.2l-.9.9"/><path d="M9.5 20h7.5a3.5 3.5 0 0 0 .4-6.97A5 5 0 0 0 8 14.6 2.7 2.7 0 0 0 9.5 20Z"/>',
  "partly-night": '<path d="M12 4.2A4.2 4.2 0 1 1 6 9.9 3.6 3.6 0 0 0 12 4.2Z"/><path d="M9.5 20h7.5a3.5 3.5 0 0 0 .4-6.97A5 5 0 0 0 8 14.6 2.7 2.7 0 0 0 9.5 20Z"/>',
  fog: '<path d="M4 8h16M6 12h12M4 16h16M8 20h8"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 8.5 3.3 3.3 0 0 0 7 15Z"/><path d="M8 18l-1 2.5M12.5 18l-1 2.5M17 18l-1 2.5"/>',
  snow: '<path d="M7 15h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 8.5 3.3 3.3 0 0 0 7 15Z"/><path d="M8 18.5h.01M12 20h.01M16 18.5h.01M10 22h.01M14 22h.01"/>',
  storm: '<path d="M7 14h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 7.5 3.3 3.3 0 0 0 7 14Z"/><path d="M12.8 14l-2.6 4h3l-1.6 4"/>',
  // media (solid)
  previous: '<path d="M6 6h2v12H6zM9.5 12 18 18V6z"/>',
  next: '<path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
  // voice (solid)
  mic: '<path d="M12 2.5a3.5 3.5 0 0 0-3.5 3.5v6a3.5 3.5 0 0 0 7 0V6A3.5 3.5 0 0 0 12 2.5Z"/><path d="M5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.93V21h-2v-3.07A7 7 0 0 1 5 11Z"/>',
  stop: '<path d="M7 7h10v10H7z"/>',
};

style("icon", `
  svg.ui-icon { width: 1em; height: 1em; }
  svg.ui-icon--line { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
  svg.ui-icon--solid { fill: currentColor; }
`);

const NS = "http://www.w3.org/2000/svg";

export const Icon = component({ name: "cloud", variant: "line", label: "" }, () => {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  return {
    el: svg,
    update(p) {
      svg.setAttribute("class", `ui-icon ui-icon--${p.variant === "solid" ? "solid" : "line"}`);
      svg.innerHTML = PATHS[p.name] || PATHS.cloud; // fixed markup from PATHS only, never data
      if (p.label) {
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", p.label);
        svg.removeAttribute("aria-hidden");
      } else {
        svg.setAttribute("aria-hidden", "true");
        svg.removeAttribute("role");
        svg.removeAttribute("aria-label");
      }
    },
  };
});
Icon.names = Object.keys(PATHS);
