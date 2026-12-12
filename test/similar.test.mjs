import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const S = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the scale factor between two lengths", () => {
  const k = S.scaleFactor(4, 10);
  close(k.factor, 2.5);
  assert.equal(k.enlargement, true);
  assert.equal(S.scaleFactor(10, 4).enlargement, false);
  close(S.scaleFactor(10, 4).factor, 0.4);
});

test("a missing side in similar triangles", () => {
  close(S.missingLength(4, 10, 6).length, 15);
  close(S.missingLength(3, 5, 9).length, 15);
  close(S.missingLength(2, 1, 8).length, 4);
});

test("area grows with the square and volume with the cube", () => {
  close(S.areaScale(2).factor, 4);
  close(S.areaScale(3).factor, 9);
  close(S.volumeScale(2).factor, 8);
  close(S.volumeScale(3).factor, 27);
  close(S.scaleArea(10, 2).area, 40);
  close(S.scaleVolume(10, 3).volume, 270);
});

test("two similar triangles", () => {
  const r = S.similarTriangles([3, 4, 5], [6, 8, 10]);
  assert.equal(r.similar, true);
  close(r.factor, 2);
  close(r.areaFactor, 4);
  close(r.volumeFactor, 8);
  assert.deepEqual(r.ratios, [2, 2, 2]);
});

test("two triangles that are not similar", () => {
  const r = S.similarTriangles([3, 4, 5], [6, 9, 10]);
  assert.equal(r.similar, false);
  assert.ok(r.ratios.some(function (v) { return Math.abs(v - 2) > 1e-9; }));
});

test("rectangles and the height ratio", () => {
  const same = S.similarRectangles(2, 3, 4, 6);
  assert.equal(same.similar, true);
  close(same.factor, 2);
  close(same.areaFactor, 4);
  assert.equal(S.similarRectangles(2, 3, 4, 8).similar, false);
});

test("a factor below one shrinks everything", () => {
  const k = S.scaleFactor(10, 5);
  close(k.factor, 0.5);
  close(S.scaleArea(100, 0.5).area, 25);
  close(S.scaleVolume(1000, 0.5).volume, 125);
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => S.scaleFactor(0, 5), /أكبر من صفر/);
  assert.throws(() => S.scaleFactor(5, -1), /أكبر من صفر/);
  assert.throws(() => S.scaleFactor("abc", 5), /لازم يكون رقم/);
  assert.throws(() => S.missingLength(4, 10, 0), /أكبر من صفر/);
  assert.throws(() => S.similarTriangles([1, 2], [2, 4]), /ثلاثة أطوال/);
  assert.throws(() => S.similarTriangles("abc", [2, 4, 6]), /ثلاث أطوال/);
  assert.throws(() => S.areaScale(0), /أكبر من صفر/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, Array: Array, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.SimilarShapes.missingLength, "function");
  close(box.SimilarShapes.missingLength(4, 10, 6).length, 15);
  assert.equal(box.SimilarShapes.similarTriangles([3, 4, 5], [6, 8, 10]).similar, true);
});