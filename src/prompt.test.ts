import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPrompt, dofLevel } from "./prompt.ts";
import { DEFAULT_CONFIG, PRESETS } from "./data.ts";

test("default portrait reads as shallow and names the lens", () => {
  const p = buildPrompt(DEFAULT_CONFIG);
  assert.match(p.en, /85mm portrait lens at f\/1\.8/);
  assert.match(dofLevel(DEFAULT_CONFIG).en, /shallow/);
});

test("wide landscape at f/11 is deep focus", () => {
  const c = { ...DEFAULT_CONFIG, shot: "xws", lens: 24, aperture: 11 };
  assert.match(dofLevel(c).en, /deep focus/);
});

test("JSON export parses and carries the scene", () => {
  const p = buildPrompt({ ...DEFAULT_CONFIG, scene: "a woman drinking mate on a balcony" });
  const j = JSON.parse(p.json);
  assert.equal(j.scene, "a woman drinking mate on a balcony");
  assert.equal(j.camera.lens.focal_length_mm, 85);
  assert.ok(p.en.startsWith("A woman drinking mate"));
});

test("every preset builds without throwing", () => {
  for (const preset of PRESETS) buildPrompt({ ...DEFAULT_CONFIG, ...preset.config });
});

test("manual pro puts exact placement in the prompt and JSON", () => {
  const c = { ...DEFAULT_CONFIG, pro: true, lens: 40, aperture: 2.2, camHeight: 3, distance: 2.5, background: 20 };
  const p = buildPrompt(c);
  assert.match(p.en, /40mm lens at f\/2\.2/);
  assert.match(p.en, /3 m above the ground, tilted \d+° down, 2\.5 m from the subject/);
  assert.match(p.en, /^High-angle|high-angle/i);
  const j = JSON.parse(p.json);
  assert.equal(j.camera.camera_height_m, 3);
  assert.equal(j.camera.background_distance_behind_subject_m, 20);
  assert.equal(j.camera.mode, "manual");
});

test("manual pro: farther camera reads as a wider shot", () => {
  const near = buildPrompt({ ...DEFAULT_CONFIG, pro: true, lens: 50, distance: 1 });
  const far = buildPrompt({ ...DEFAULT_CONFIG, pro: true, lens: 50, distance: 8 });
  assert.match(near.en, /close-up/i);
  assert.match(far.en, /wide shot|full shot/i);
});
