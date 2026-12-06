import { test } from "node:test";
import assert from "node:assert/strict";
import { depthOfField, blurDiskMm, distanceForFraming } from "./optics.ts";

const close = (a: number, b: number, tol: number) =>
  assert.ok(Math.abs(a - b) <= tol, `${a} not within ${tol} of ${b}`);

test("50mm f/8 at 3 m matches published DoF tables", () => {
  const d = depthOfField(50, 8, 3);
  close(d.hyperfocal, 10.47, 0.05);
  close(d.near, 2.34, 0.03);
  close(d.far, 4.19, 0.05);
});

test("focused beyond hyperfocal gives infinite far limit", () => {
  const d = depthOfField(24, 11, 5);
  assert.equal(d.far, Infinity);
});

test("blur is zero at the focus plane and grows with aperture", () => {
  assert.equal(blurDiskMm(85, 1.8, 2, 2), 0);
  assert.ok(blurDiskMm(85, 1.8, 2, 10) > blurDiskMm(85, 8, 2, 10));
});

test("longer lens needs more distance for the same framing", () => {
  close(distanceForFraming(85, 0.34, 24), 1.204, 0.01);
  assert.ok(distanceForFraming(135, 1, 24) > distanceForFraming(35, 1, 24));
});
