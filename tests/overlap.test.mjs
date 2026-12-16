import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { parseDurationMinutes: p, overlaps, isBusy, visibleRange, normalizeSettings, queryRange, slotStatus } =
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

// Local-time helper: day 10 or 11 of Dec 2026.
const at = (h, m = 0, day = 10) => new Date(2026, 11, day, h, m).getTime();
const block = (a, b) => ({ start: new Date(a).toISOString(), end: new Date(b).toISOString() });
const OFF = { gapMin: 0, maxPerDay: 0 };

test("normalizeSettings falls back to off", () => {
  assert.deepEqual(normalizeSettings(undefined), OFF);
  assert.deepEqual(normalizeSettings({ gapMin: "15", maxPerDay: "4" }), { gapMin: 15, maxPerDay: 4 });
  assert.deepEqual(normalizeSettings({ gapMin: 7, maxPerDay: 99 }), OFF);
  assert.deepEqual(normalizeSettings({ gapMin: "x", maxPerDay: -1 }), OFF);
});

test("settings off: same answer as before", () => {
  const busy = [block(at(11), at(11, 30))];
  assert.equal(slotStatus(at(11), 30, busy, OFF), "busy");
  assert.equal(slotStatus(at(11, 30), 30, busy, OFF), "free");
  assert.equal(slotStatus(at(10, 30), 30, busy, OFF), "free");
});

test("gap applies after and before a meeting", () => {
  const busy = [block(at(11), at(11, 30))];
  const s = { gapMin: 15, maxPerDay: 0 };
  assert.equal(slotStatus(at(11), 30, busy, s), "busy");
  assert.equal(slotStatus(at(11, 30), 30, busy, s), "limited");
  assert.equal(slotStatus(at(11, 45), 30, busy, s), "free"); // exactly the gap is enough
  assert.equal(slotStatus(at(10, 30), 30, busy, s), "limited");
  assert.equal(slotStatus(at(10, 15), 30, busy, s), "free");
});

test("daily max greys the rest of that day only", () => {
  const busy = [block(at(9), at(10)), block(at(13), at(14))];
  assert.equal(slotStatus(at(16), 30, busy, { gapMin: 0, maxPerDay: 2 }), "limited");
  assert.equal(slotStatus(at(16), 30, busy, { gapMin: 0, maxPerDay: 3 }), "free");
  assert.equal(slotStatus(at(16, 0, 11), 30, busy, { gapMin: 0, maxPerDay: 2 }), "free");
  assert.equal(slotStatus(at(9), 30, busy, { gapMin: 0, maxPerDay: 2 }), "busy");
});

test("a meeting running past midnight counts on the day it starts", () => {
  const busy = [block(at(23), at(0, 30, 11))];
  assert.equal(slotStatus(at(9), 30, busy, { gapMin: 0, maxPerDay: 1 }), "limited");
  assert.equal(slotStatus(at(9, 0, 11), 30, busy, { gapMin: 0, maxPerDay: 1 }), "free");
});

test("queryRange asks for no more than the settings need", () => {
  const starts = [at(10), at(15)];
  assert.deepEqual(queryRange(starts, 30, OFF), { min: at(10), max: at(15, 30) });
  assert.deepEqual(queryRange(starts, 30, { gapMin: 15, maxPerDay: 0 }), { min: at(9, 45), max: at(15, 45) });
  assert.deepEqual(queryRange(starts, 30, { gapMin: 15, maxPerDay: 3 }), { min: at(0), max: at(0, 0, 11) });
  // a gap that reaches over midnight still gets looked up
  assert.equal(queryRange([at(0)], 30, { gapMin: 15, maxPerDay: 3 }).min, at(23, 45, 9));
  assert.equal(queryRange([], 30, OFF), null);
});

test("days are 23 or 25 hours long at clock changes", () => {
  const r = queryRange([new Date(2026, 10, 1, 12).getTime()], 30, { gapMin: 0, maxPerDay: 1 });
  assert.equal(r.min, new Date(2026, 10, 1).getTime());
  assert.equal(r.max, new Date(2026, 10, 2).getTime());
});
