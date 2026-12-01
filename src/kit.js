/*
 * UI kit core: the building blocks shared by the dock (dockapp) and the desktop shell.
 *
 *   atoms      smallest pieces with no meaning of their own: Icon, Button, Eyebrow, Readout, ...
 *   molecules  a few atoms that do one job together: ClockFace, TaskRow, TransportControls, ...
 *   organisms  live in the apps (dock widgets, desktop-shell elements): data + timers around molecules
 *
 * Every atom and molecule is a plain function `Name(props) -> { el, set(props) }`:
 *   el     the root element, ready to append
 *   set()  updates it in place with new props (merged into the previous ones), so a host can
 *          re-render every second without rebuilding the DOM.
 * Components never read app data or settings; hosts pass everything in as props.
 *
 * Styling comes from CSS custom properties (the token vocabulary in themes/tokens.js), so every
 * theme in themes/palettes.js works with every component. Sizes are multiples of --ui-unit
 * (default 1vmin, the dock's full-screen scale); a desktop panel sets e.g. --ui-unit: 1.4px.
 */

const injected = new Set();

/** Adds a component's CSS to the page once (per id). */
export function style(id, css) {
  if (injected.has(id) || typeof document === "undefined") return;
  injected.add(id);
  const node = document.createElement("style");
  node.dataset.ui = id;
  node.textContent = css;
  document.head.append(node);
}

/** document.createElement with a class and optional text (always as textContent: data is untrusted). */
export function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

/**
 * Wraps a render function into the `{ el, set }` contract.
 * `build(props)` returns the root element and `update(props)`; set() merges and calls update.
 * The returned factory carries `defaults`, which the custom-element adapter uses for attributes.
 */
export function component(defaults, build) {
  const factory = function (props) {
    let current = Object.assign({}, defaults, props);
    const parts = build(current);
    parts.update(current);
    return {
      el: parts.el,
      set(next) {
        current = Object.assign({}, current, next);
        parts.update(current);
        return this;
      },
      get props() {
        return current;
      },
    };
  };
  factory.defaults = defaults;
  return factory;
}
