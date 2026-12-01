import type { Factory } from "./index.js";
export function kebab(name: string): string;
/** Wraps a component factory as a custom element: kebab-case attributes, camelCase properties. */
export function defineElement(tag: string, factory: Factory, registry?: CustomElementRegistry): void;
/** Defines `<prefix>-icon`, `<prefix>-clock-face`, ... for every atom and molecule; returns the tags. */
export function defineKitElements(prefix?: string, registry?: CustomElementRegistry): string[];
