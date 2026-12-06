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
