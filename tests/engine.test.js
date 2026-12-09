import test from "node:test";
import assert from "node:assert/strict";
import { patternSVG, tileNote } from "../src/engine/pattern.js";
import {
  normalize,
  defaults,
  layouts,
  motifs,
  basis,
  parseBrief,
  recipe,
} from "../src/data/catalog.js";
import { design, productSettings } from "../src/services/design.js";
import { products, productSVG } from "../src/art/products.js";
import { submitWorkflow, getWorkflowHistory } from "../server/comfy.js";
test("same parameters reproduce vector output and every numeric control changes geometry", () => {
  const original = patternSVG(defaults);
  assert.equal(original, patternSVG(structuredClone(defaults)));
  for (const [k, v] of Object.entries({
    seed: 947,
    density: 1,
    size: 68,
    symmetry: 3,
    repeat: 4,
    stroke: 5,
    angle: 32,
    complexity: 2,
    count: 3,
    spacing: 12,
    texture: 62,
    crop: 53,
    mirror: true,
  }))
    assert.notEqual(patternSVG({ ...defaults, [k]: v }), original, k);
  assert.doesNotMatch(original, /<image|<script|foreignObject/i);
});
test("catalog layouts, motifs, palette, crop proof and source metadata", () => {
  assert.equal(
    new Set(
      Object.keys(layouts).map((layout) => patternSVG({ ...defaults, layout })),
    ).size,
    6,
  );
  assert.equal(
    new Set(
      Object.keys(motifs).map((motif) => patternSVG({ ...defaults, motif })),
    ).size,
    6,
  );
  assert.notEqual(patternSVG(defaults, 3), patternSVG(defaults, 5));
  assert.match(tileNote({ ...defaults, crop: 80 }), /接缝/);
  for (let i = 0; i < 12; i++) {
    const v = recipe(i);
    assert.ok(basis(v.p).来源.url.startsWith("http"));
    assert.equal(design(v).p.seed, v.p.seed);
  }
});
test("import validation, clamping, escaped color inputs, prompt recognition", () => {
  assert.throws(() => design({}));
  const r = normalize({
    density: 1000,
    seed: -1,
    colors: ["url(https://invalid)"],
    motif: "constructor",
  });
  assert.equal(r.density, 5);
  assert.equal(r.seed, 0);
  assert.equal(r.colors[0], defaults.colors[0]);
  assert.equal(r.motif, "diamond");
  assert.equal(productSettings({ scale: 900, type: "__proto__" }).scale, 2.5);
  assert.equal(
    parseBrief("菱形纹，靛蓝与朱红，四方连续，简约").patch.complexity,
    2,
  );
  assert.deepEqual(parseBrief("xyz").matched, []);
});
test("eight vector product surfaces use the current tile and transforms", () => {
  const t = patternSVG(defaults);
  for (const type of Object.keys(products)) {
    let a = productSVG(type, t, {});
    assert.match(a, /<pattern/);
    assert.notEqual(a, productSVG(type, t, { angle: 23, scale: 1.8 }));
    assert.notEqual(
      a,
      productSVG(type, patternSVG({ ...defaults, seed: 2009 }), {}),
    );
  }
});
test("ComfyUI adapter implements enqueue and history against an isolated stub", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push([String(url), options]);
    return new Response(
      JSON.stringify(
        calls.length === 1 ? { prompt_id: "demo" } : { demo: { outputs: {} } },
      ),
    );
  });
  assert.equal(
    await submitWorkflow(
      "http://localhost:8188",
      { 1: { class_type: "Example" } },
      "stub",
    ),
    "demo",
  );
  assert.deepEqual(
    await getWorkflowHistory("http://localhost:8188", "demo", "stub"),
    { demo: { outputs: {} } },
  );
  assert.equal(calls[0][1].headers.Authorization, "Bearer stub");
  assert.match(calls[1][0], /history\/demo$/);
});
