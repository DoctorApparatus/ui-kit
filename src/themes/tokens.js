/*
 * The token vocabulary: CSS custom properties every component reads and every palette sets.
 * Names come from the dock, which defined them first; --muted, --info and --radius were added for
 * the desktop shell. A host sets defaults on :root (baseCss() below, or dockapp's dream.css) and a
 * palette overrides them under html[data-theme="<id>"].
 */

/** name -> [default, what it is for] */
export const TOKENS = {
  "--bg": ["#000", "page / panel background"],
  "--fg": ["#ececf0", "text and icons"],
  "--muted": ["color-mix(in srgb, var(--fg) 62%, var(--bg))", "secondary text"],
  "--card": ["color-mix(in srgb, var(--fg) 7%, transparent)", "raised surface: cards, hover, selection"],
  "--line": ["rgba(255,255,255,0.12)", "hairlines between rows"],
  "--line-strong": ["rgba(255,255,255,0.25)", "outlines of buttons, strong rules"],
  "--focus": ["var(--late)", "the primary signal colour (accent): focus phase, active state"],
  "--info": ["var(--break)", "a second signal colour: selection, links, info"],
  "--late": ["#ff8a6b", "overdue, errors"],
  "--ok": ["#7bd88f", "success, done"],
  "--break": ["var(--ok)", "pomodoro break phases"],
  "--on-tone": ["#000", "text on a --focus / --break fill"],
  "--radius": ["2px", "corner radius of panels and controls (dock components size their own)"],
  "--font": ["system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif", "body text"],
  "--font-time": ["var(--font)", "big numbers: clock, timers"],
  "--time-weight": ["200", "weight of big numbers"],
  "--time-spacing": ["0.02em", "letter spacing of big numbers"],
  "--dim": ["0.55", "opacity of dimmed content (night hours)"],
  "--ui-unit": ["1vmin", "size unit of all components: 1vmin full screen, a few px in a panel"],
};

/** `:root { ... }` with every default, for hosts that don't define their own (dockapp has dream.css). */
export function baseCss(selector = ":root") {
  const body = Object.entries(TOKENS)
    .map(([name, [value]]) => `  ${name}: ${value};`)
    .join("\n");
  return `${selector} {\n${body}\n}\n`;
}
