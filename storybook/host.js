/*
 * Default story host for the kit's stories: the kit's own ES modules.
 * Stories import from "@ui-kit/host"; each app's Storybook aliases that name (see the README):
 *   desktop-shell  -> this file
 *   dockapp        -> its own host module that exports window.DockUI from the copy the phone runs
 */
import * as kit from "../src/index.js";

export const UI = { style: kit.style, el: kit.el, component: kit.component, atoms: kit.atoms, molecules: kit.molecules };

/** A theme's own clock renderer (the dock's dot matrix theme draws the time), or null. */
export const renderTime = () => null;
