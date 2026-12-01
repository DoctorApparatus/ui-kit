// First import of global.js: the palette CSS goes in before the component CSS, where the dock's
// theme files used to declare these variables.
import { style } from "./kit.js";
import { paletteCss } from "./themes/palettes.js";

style("palettes", paletteCss());
