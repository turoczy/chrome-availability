import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { parseDurationMinutes: p, overlaps, isBusy, visibleRange } =
  createRequire(import.meta.url)("../lib.js");

test("duration parsing", () => {
  assert.equal(p("60 min appointments"), 60);
  assert.equal(p("30 min appointments"), 30);
  assert.equal(p("90 min"), 90);
  assert.equal(p("1 hr"), 60);
  assert.equal(p("1 hour"), 60);
  assert.equal(p("1.5 hours"), 90);
  assert.equal(p("1 hr 30 min"), 90);
  assert.equal(p("nothing here"), null);
  assert.equal(p(""), null);
});

test("overlaps is half-open", () => {
  assert.equal(overlaps(0, 10, 5, 15), true);
  assert.equal(overlaps(0, 10, 10, 20), false);
  assert.equal(overlaps(10, 20, 0, 10), false);
  assert.equal(overlaps(0, 10, 2, 3), true);
});

test("isBusy with ISO busy intervals", () => {
  const s = 1796925600000, h = 3600000;
  const busy = [{ start: new Date(s + h).toISOString(), end: new Date(s + 2 * h).toISOString() }];
  assert.equal(isBusy(s, 60, busy), false);
  assert.equal(isBusy(s, 90, busy), true);
  assert.equal(isBusy(s + h, 60, busy), true);
  assert.equal(isBusy(s + 2 * h, 60, busy), false);
  assert.equal(isBusy(s, 60, []), false);
});

test("visibleRange", () => {
  assert.deepEqual(visibleRange([1000, 5000, 3000], 1), { min: 1000, max: 65000 });
  assert.equal(visibleRange([], 30), null);
});
