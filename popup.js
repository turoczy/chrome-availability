(async function () {
  const L = self.BookingOverlayLib;
  const gap = document.getElementById("gapMin");
  const max = document.getElementById("maxPerDay");
  const status = document.getElementById("status");

  for (const m of L.GAP_CHOICES) gap.add(new Option(m ? m + " minutes" : "None", m));
  max.add(new Option("Unlimited", 0));
  for (let n = 1; n <= L.MAX_PER_DAY; n++) max.add(new Option(n, n));

  async function save() {
    try {
      await self.BookingSettings.save({ gapMin: gap.value, maxPerDay: max.value });
      status.textContent = "Saved.";
    } catch (e) {
      status.textContent = "Couldn’t save. Try again.";
      return;
    }
    // Refresh any booking pages that are open. Other tabs have no listener and are skipped.
    for (const tab of await chrome.tabs.query({})) {
      chrome.tabs.sendMessage(tab.id, { type: "settings-changed" }).catch(() => {});
    }
  }

  try {
    const s = await self.BookingSettings.load();
    gap.value = s.gapMin;
    max.value = s.maxPerDay;
  } catch (e) {
    status.textContent = "Couldn’t read your settings.";
  }
  gap.disabled = max.disabled = false;
  gap.addEventListener("change", save);
  max.addEventListener("change", save);
})();
