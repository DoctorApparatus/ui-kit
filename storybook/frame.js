/* Layout helpers for atom and molecule stories (import storybook/preview.css for their styles). */
export function frame(...children) {
  const el = document.createElement("div");
  el.className = "sb-frame";
  el.append(...children);
  return el;
}

export function row(...children) {
  const el = document.createElement("div");
  el.className = "sb-row";
  el.append(...children);
  return el;
}

export function cell(node, caption) {
  const el = document.createElement("div");
  el.className = "sb-cell";
  const c = document.createElement("div");
  c.className = "sb-caption";
  c.textContent = caption;
  el.append(node, c);
  return el;
}

/** A width-limited box, e.g. for list rows that need a panel-like width. */
export function width(...children) {
  const el = document.createElement("div");
  el.className = "sb-width";
  el.append(...children);
  return el;
}
