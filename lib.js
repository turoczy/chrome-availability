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

  const api = { parseDurationMinutes, overlaps, isBusy, visibleRange, toMs };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BookingOverlayLib = api;
})(typeof self !== "undefined" ? self : globalThis);
