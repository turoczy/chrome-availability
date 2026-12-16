(function () {
  const L = self.BookingOverlayLib;
  let chip = null, dismissed = false, timer = null, lastKey = "", runId = 0;

  function pageDuration() {
    const text = document.body.innerText || "";
    const line = (text.match(/[^\n]*\bappointments?\b[^\n]*/i) || [""])[0];
    const d = L.parseDurationMinutes(line) || L.parseDurationMinutes(text);
    if (d) return d;
    console.log("[Chrome Availability] duration not found, defaulting to 30 min");
    return 30;
  }

  function setChip(text) {
    if (dismissed) return;
    if (!chip) {
      chip = document.createElement("div");
      chip.className = "bo-chip";
      const span = document.createElement("span");
      span.className = "bo-chip-text";
      const x = document.createElement("button");
      x.className = "bo-chip-x";
      x.type = "button";
      x.setAttribute("aria-label", "Dismiss");
      x.textContent = "×";
      x.addEventListener("click", () => { dismissed = true; chip.remove(); });
      chip.append(span, x);
      document.body.appendChild(chip);
    }
    chip.querySelector(".bo-chip-text").textContent = text;
  }

  function send(msg) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(msg, (r) => {
          resolve(chrome.runtime.lastError ? { ok: false, error: chrome.runtime.lastError.message } : r);
        });
      } catch (e) { resolve({ ok: false, error: String(e.message || e) }); }
    });
  }

  async function run() {
    const slots = Array.from(document.querySelectorAll("button[data-date-time]"))
      .map((el) => ({ el, start: Number(el.getAttribute("data-date-time")) }))
      .filter((s) => Number.isFinite(s.start));
    if (!slots.length) return;
    const dur = pageDuration();
    const saved = await send({ type: "settings" });
    const settings = L.normalizeSettings(saved && saved.settings); // unreadable = off
    const range = L.queryRange(slots.map((s) => s.start), dur, settings);
    const key = [range.min, range.max, dur, slots.length, settings.gapMin, settings.maxPerDay].join("|");
    if (key === lastKey && slots.every((s) => s.el.dataset.boDone)) return;
    lastKey = key;
    const id = ++runId;

    setChip("Checking your calendar…");
    const r = await send({
      type: "freebusy",
      timeMin: new Date(range.min).toISOString(),
      timeMax: new Date(range.max).toISOString(),
    });
    if (id !== runId) return; // a newer run has taken over
    if (!r || !r.ok) {
      lastKey = ""; // allow retry on next change
      setChip("Couldn’t read your calendar: " + ((r && r.error) || "unknown"));
      return;
    }

    let n = 0, limited = 0;
    for (const s of slots) {
      const status = L.slotStatus(s.start, dur, r.busy, settings);
      s.el.dataset.boDone = "1";
      s.el.classList.toggle("bo-busy", status !== "free");
      if (status === "busy") n++;
      if (status === "limited") limited++;
    }
    setChip("Your calendar: " + n + " of " + slots.length + " slots busy" +
      (limited ? ", " + limited + " more past your limits" : ""));
  }

  function schedule() { clearTimeout(timer); timer = setTimeout(run, 400); }

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === "settings-changed") schedule();
  });

  const ours = (n) => n.nodeType === 1 && n.classList.contains("bo-chip");
  new MutationObserver((muts) => {
    if (muts.every((m) => [...m.addedNodes, ...m.removedNodes].every(ours))) return;
    schedule();
  }).observe(document.body, { childList: true, subtree: true });
  schedule();
})();
