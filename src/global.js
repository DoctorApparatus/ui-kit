/*
 * Classic-script build for pages without a bundler (the dock: dockapp/src-tauri/dream). Built into
 * dist/ui-kit.iife.js by scripts/build.mjs and copied into the app; it defines the same
 * window.DockUI the dock's own ui/ scripts used to:
 *   { style, el, component, atoms, molecules } plus palettes, paletteCss, tokens, version
 * Load it where the old ui/kit.js + atoms + molecules <script> tags were (after the dock themes,
 * before the widgets), so component CSS still wins ties like before.
 */
import "./global-palettes.js";
import { style, el, component } from "./kit.js";
import * as atoms from "./atoms/index.js";
import * as molecules from "./molecules/index.js";
import { PALETTES, paletteCss } from "./themes/palettes.js";
import { TOKENS } from "./themes/tokens.js";
import { version } from "./version.js";

window.DockUI = {
  style,
  el,
  component,
  atoms: { ...atoms },
  molecules: { ...molecules },
  palettes: PALETTES,
  paletteCss,
  tokens: TOKENS,
  version,
};
