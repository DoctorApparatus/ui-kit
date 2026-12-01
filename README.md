# ui-kit

Shared UI for the Gloaming dock (`../dockapp`) and the desktop shell (`../desktop-shell`): atoms,
molecules, design tokens, colour palettes and a custom-element adapter. Plain ES modules, no
framework.

## What's in it

| Path | What |
|---|---|
| `src/atoms/`, `src/molecules/` | Components: `Name(props) -> { el, set(props) }`. Each injects its CSS once. |
| `src/themes/tokens.js` | The token vocabulary (`--bg`, `--card`, `--fg`, `--muted`, `--line`, `--focus`, `--info`, `--late`, `--ok`, `--radius`, `--font`, `--ui-unit`, …) with defaults. |
| `src/themes/palettes.js` | Palettes: the dock's `classic`, `business`, `dotmatrix`, `cream`, `testchamber`, `nightred` and the desktop's `clinical`. `applyTheme(id)` sets `data-theme` on `<html>`. |
| `src/elements.js` | `defineKitElements("ui")`: every component as a custom element (`<ui-button>`, `<ui-clock-face>`). Attributes in kebab-case, structured props as properties. |
| `dist/ui-kit.iife.js` | One script for pages without a bundler (the dock): sets `window.DockUI`. |
| `fonts/` | Figtree and Instrument Sans (SIL Open Font License), used by the `classic` palette. |
| `stories/` | Storybook stories for the atoms, molecules and palettes. They have no Storybook of their own: each app's Storybook includes them. |

Sizes are `calc(N * var(--ui-unit, 1vmin))`: on the phone that is 1vmin as before; the desktop
sets `--ui-unit: 4px`.

## Use

Desktop shell (bundled with Vite): `"@apparatus/ui-kit": "file:../ui-kit"` in package.json, then

```js
import { applyTheme } from "@apparatus/ui-kit/themes";
import { defineKitElements } from "@apparatus/ui-kit/elements";
applyTheme("clinical");
defineKitElements("ui");
```

Modules get the same components as `shell.ui`.

Dock (plain `<script>` tags): a committed copy at `src-tauri/dream/vendor/ui-kit.js`. After a
change here, run `npm run kit:sync` in `../dockapp`. Its tests fail while the copy is out of date.

## Change something

1. Edit a component in `src/`, or add one (export it from `src/atoms/index.js` or
   `src/molecules/index.js` and write a story in `stories/`).
2. `npm run build` to rebuild `dist/ui-kit.iife.js`. Commit it; the dock vendors it.
3. `npm test`: the build is fresh, every component has a story, no raw `vmin` left, palettes use
   known tokens and keep readable contrast.
4. `npm run kit:sync` in `../dockapp`, then check both Storybooks.

## Stories in each app

Both apps' `.storybook/main.js` add `../ui-kit/stories` when this repo sits next to them, and
alias `@ui-kit/host`, the module the stories import their components from:

- desktop-shell: `storybook/host.js` (this repo's ES modules)
- dockapp: its own host, which hands out the vendored copy the phone runs and lets a dock theme
  draw the clock
