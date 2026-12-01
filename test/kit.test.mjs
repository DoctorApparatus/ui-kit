import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";

const src = new URL("../src/", import.meta.url);
const stories = new URL("../stories/", import.meta.url);
const files = (level) => readdirSync(new URL(`${level}/`, src)).filter((f) => f !== "index.js");

test("dist/ui-kit.iife.js is a fresh build of src (run `npm run build` after changes)", () => {
  execFileSync(process.execPath, [new URL("../scripts/build.mjs", import.meta.url).pathname, "--check"], { stdio: "pipe" });
});

test("every atom and molecule is exported by its index and has a story", () => {
  for (const level of ["atoms", "molecules"]) {
    const index = readFileSync(new URL(`${level}/index.js`, src), "utf8");
    const storyNames = readdirSync(new URL(`${level}/`, stories)).map((f) => f.replace(".stories.js", "").toLowerCase());
    for (const f of files(level)) {
      assert.ok(index.includes(`"./${f}"`), `${level}/index.js does not export ${f}`);
      assert.ok(storyNames.includes(f.replace(".js", "").replace(/-/g, "")), `no story for ${level}/${f}`);
    }
  }
});

test("component CSS sizes go through --ui-unit (so desktop panels can rescale them)", () => {
  for (const level of ["atoms", "molecules"]) {
    for (const f of files(level)) {
      const text = readFileSync(new URL(`${level}/${f}`, src), "utf8");
      assert.doesNotMatch(text.replace(/var\(--ui-unit, 1vmin\)/g, ""), /\dvmin/, `${level}/${f} has a raw vmin size`);
    }
  }
});

// --- palettes ---------------------------------------------------------------------------------------

const { PALETTES, paletteCss } = await import("../src/themes/palettes.js");
const { TOKENS, baseCss } = await import("../src/themes/tokens.js");

const lum = (c) => {
  let rgb;
  if (/^#[0-9a-f]{3}$/i.test(c)) rgb = [1, 2, 3].map((i) => parseInt(c[i] + c[i], 16));
  else if (/^#[0-9a-f]{6}$/i.test(c)) rgb = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  else return null; // rgba / color-mix: not checked
  const [r, g, b] = rgb.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  if (x === null || y === null) return Infinity;
  const [hi, lo] = [x, y].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
};

test("palettes have unique ids and only use known tokens", () => {
  const ids = PALETTES.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of PALETTES) {
    for (const vars of [p.vars, p.night || {}]) {
      for (const k of Object.keys(vars)) assert.ok(k in TOKENS, `${p.id}: unknown token ${k}`);
    }
    for (const k of ["--bg", "--fg", "--focus", "--on-tone", "--line", "--line-strong"]) assert.ok(p.vars[k], `${p.id} misses ${k}`);
  }
});

test("palettes are readable: text on background, and text on the accent fill", () => {
  for (const p of PALETTES) {
    for (const [tag, vars] of [["day", p.vars], ["night", p.night]]) {
      if (!vars) continue;
      const v = { ...p.vars, ...vars };
      // Night red is dim red on black on purpose (it must not wake you up).
      const minText = p.id === "nightred" ? 3 : 7;
      assert.ok(contrast(v["--fg"], v["--bg"]) >= minText, `${p.id} ${tag}: --fg on --bg`);
      assert.ok(contrast(v["--on-tone"], v["--focus"]) >= 2.5, `${p.id} ${tag}: --on-tone on --focus`);
    }
  }
});

test("paletteCss scopes every palette to html[data-theme] and adds night and photo-proof selectors", () => {
  const css = paletteCss();
  for (const p of PALETTES) {
    assert.ok(css.includes(`html[data-theme="${p.id}"]`), p.id);
    if (p.night) assert.ok(css.includes(`html[data-theme="${p.id}"].night {`), `${p.id} night`);
  }
  assert.ok(css.includes('html.has-photos[data-theme="nightred"]:root'));
  assert.equal(paletteCss("nope"), "");
  assert.match(baseCss(), /^:root \{\n  --bg: #000;/);
});

// --- custom elements ---------------------------------------------------------------------------------

test("defineKitElements registers every component as ui-<kebab-name> with attributes for its props", async () => {
  globalThis.HTMLElement ??= class {};
  const { defineKitElements } = await import("../src/elements.js");
  const defined = new Map();
  const registry = { get: (t) => defined.get(t), define: (t, c) => defined.set(t, c) };
  const tags = defineKitElements("ui", registry);
  assert.equal(tags.length, files("atoms").length + files("molecules").length);
  for (const f of [...files("atoms"), ...files("molecules")]) assert.ok(defined.has(`ui-${f.replace(".js", "")}`), f);
  assert.deepEqual(defined.get("ui-transport-controls").observedAttributes, ["playing", "can-previous", "can-next"]);
  assert.deepEqual(defined.get("ui-eyebrow").observedAttributes, ["text", "variant"]);
  // defining twice is a no-op, not an error
  assert.equal(defineKitElements("ui", registry).length, tags.length);
});
