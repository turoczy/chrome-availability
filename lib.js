// Pure helpers (no DOM / chrome APIs). Works as content script global and as a node module.
(function (root) {
  function parseDurationMinutes(text) {
    if (!text) return null;
    let m = /(\d+(?:\.\d+)?)\s*(?:hr|hrs|hour|hours)\b(?:\s*(?:and\s*)?(\d+)\s*min)?/i.exec(text);
    if (m) return Math.round(parseFloat(m[1]) * 60) + (m[2] ? parseInt(m[2], 10) : 0);
    m = /(\d+)\s*min(?:ute)?s?\b/i.exec(text);
    if (m) return parseInt(m[1], 10);
    return null;
  }

  // Half-open overlap: [aStart,aEnd) vs [bStart,bEnd)
  function overlaps(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
  }

  function toMs(v) { return typeof v === "number" ? v : Date.parse(v); }

  // busy: [{start,end}] as ISO strings or epoch ms.
  function isBusy(slotStartMs, durationMin, busy) {
    const end = slotStartMs + durationMin * 60000;
    return (busy || []).some((b) => overlaps(slotStartMs, end, toMs(b.start), toMs(b.end)));
  }

  function visibleRange(starts, durationMin) {
    if (!starts.length) return null;
    return {
      min: Math.min.apply(null, starts),
      max: Math.max.apply(null, starts) + durationMin * 60000,
    };
  }

  // Settings. 0 means off: no gap, unlimited meetings.
  const GAP_CHOICES = [0, 5, 10, 15, 30, 45, 60];
  const MAX_PER_DAY = 10;

  function normalizeSettings(raw) {
    const gap = Number(raw && raw.gapMin), max = Number(raw && raw.maxPerDay);
    return {
      gapMin: GAP_CHOICES.includes(gap) ? gap : 0,
      maxPerDay: Number.isInteger(max) && max >= 1 && max <= MAX_PER_DAY ? max : 0,
    };
  }

  // Local midnight of the day containing ms, plus addDays. Date handles clock changes.
  function dayStart(ms, addDays) {
    const d = new Date(ms);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + (addDays || 0)).getTime();
  }

  // What to ask Google for: the slots, widened by the gap, and to whole days for the daily max.
  function queryRange(starts, durationMin, settings) {
    const r = visibleRange(starts, durationMin);
    if (!r) return null;
    const gap = settings.gapMin * 60000;
    const out = { min: r.min - gap, max: r.max + gap };
    if (settings.maxPerDay) {
      out.min = Math.min(out.min, dayStart(r.min));
      out.max = Math.max(out.max, dayStart(Math.max.apply(null, starts), 1));
    }
    return out;
  }

  // "busy" = clashes with the calendar. "limited" = open, but too close to a meeting
  // or on a day that's full. Free/busy has no event count, so each busy block is one meeting.
  function slotStatus(slotStartMs, durationMin, busy, settings) {
    if (isBusy(slotStartMs, durationMin, busy)) return "busy";
    const gap = settings.gapMin;
    if (gap && isBusy(slotStartMs - gap * 60000, durationMin + 2 * gap, busy)) return "limited";
    if (settings.maxPerDay) {
      const from = dayStart(slotStartMs), to = dayStart(slotStartMs, 1);
      const count = (busy || []).filter((b) => toMs(b.start) >= from && toMs(b.start) < to).length;
      if (count >= settings.maxPerDay) return "limited";
    }
    return "free";
  }

  const api = {
    parseDurationMinutes, overlaps, isBusy, visibleRange, toMs,
    GAP_CHOICES, MAX_PER_DAY, normalizeSettings, queryRange, slotStatus,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BookingOverlayLib = api;
})(typeof self !== "undefined" ? self : globalThis);
