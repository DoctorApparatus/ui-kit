/*
 * Custom-element adapter: any kit component as a tag, for declarative hosts such as desktop-shell's
 * shell.toml layouts (`{ element = "ui-clock-face", props = { time = "14:05" } }`).
 *
 * Props work both ways a declarative host sets them:
 *   attributes  kebab-case names of the component's defaults (`can-previous`), parsed by the
 *               default's type: numbers, booleans ("" / "true" = true), JSON for objects/arrays
 *   properties  the camelCase names (`el.canPrevious = false`, `el.due = { text, tone }`), except
 *               names an element already has (id, title): use the attribute for those
 * Changes after connecting call the component's set(), so updates are cheap.
 */
import * as atoms from "./atoms/index.js";
import * as molecules from "./molecules/index.js";

export const kebab = (name) => name.replace(/[A-Z]/g, (c, i) => (i ? "-" : "") + c.toLowerCase());
const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const SET = Symbol("set");

function parse(raw, sample) {
  if (typeof sample === "number") return Number(raw);
  if (typeof sample === "boolean") return raw !== null && raw !== "false";
  if (sample !== null && typeof sample === "object") {
    try {
      return JSON.parse(raw);
    } catch {
      return sample;
    }
  }
  return raw ?? "";
}

/** Defines `tag` as a custom element rendering `factory` (a kit component). No-op if taken. */
export function defineElement(tag, factory, registry = globalThis.customElements) {
  if (!registry || registry.get(tag)) return;
  const defaults = factory.defaults || {};
  const keys = Object.keys(defaults);

  class KitElement extends HTMLElement {
    static observedAttributes = keys.map(kebab);
    #props = {};
    #inst = null;

    connectedCallback() {
      if (this.#inst) return;
      for (const key of keys) {
        const attr = kebab(key);
        if (this.hasAttribute(attr) && !(key in this.#props)) this.#props[key] = parse(this.getAttribute(attr), defaults[key]);
      }
      this.#inst = factory(this.#props);
      this.replaceChildren(this.#inst.el);
    }

    attributeChangedCallback(attr, _old, value) {
      const key = camel(attr);
      this[SET](key, parse(value, defaults[key]));
    }

    /** The live component ({ el, set, props }), once connected. */
    get component() {
      return this.#inst;
    }

    [SET](key, value) {
      this.#props[key] = value;
      this.#inst?.set({ [key]: value });
    }
  }
  for (const key of keys) {
    // Keep native meanings (id, title, ...): those props are set through attributes.
    if (key in HTMLElement.prototype) continue;
    Object.defineProperty(KitElement.prototype, key, {
      configurable: true,
      get() {
        return this.component ? this.component.props[key] : undefined;
      },
      set(value) {
        this[SET](key, value);
      },
    });
  }
  registry.define(tag, KitElement);
}

/** Every atom and molecule as `<prefix>-<name>`: ui-icon, ui-readout, ui-clock-face, ui-task-row, ... */
export function defineKitElements(prefix = "ui", registry = globalThis.customElements) {
  const tags = [];
  for (const [name, factory] of Object.entries({ ...atoms, ...molecules })) {
    const tag = `${prefix}-${kebab(name)}`;
    defineElement(tag, factory, registry);
    tags.push(tag);
  }
  return tags;
}
