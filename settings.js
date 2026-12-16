// Saves the two settings in the extension's own IndexedDB, which needs no extra permission
// (chrome.storage would). Used by the popup and the service worker. Needs lib.js first.
(function (root) {
  function withStore(mode, fn) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open("chrome-availability", 1);
      open.onupgradeneeded = () => open.result.createObjectStore("settings");
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result;
        const tx = db.transaction("settings", mode);
        const req = fn(tx.objectStore("settings"));
        tx.oncomplete = () => { db.close(); resolve(req.result); };
        tx.onabort = () => { db.close(); reject(tx.error); };
      };
    });
  }

  root.BookingSettings = {
    load: () => withStore("readonly", (s) => s.get("settings"))
      .then(root.BookingOverlayLib.normalizeSettings),
    save: (value) => withStore("readwrite", (s) =>
      s.put(root.BookingOverlayLib.normalizeSettings(value), "settings")),
  };
})(self);
