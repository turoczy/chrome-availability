importScripts("lib.js", "settings.js");

const CACHE_MS = 5 * 60 * 1000;
const cache = new Map(); // key -> {at, busy}

function getToken(interactive) {
  return new Promise((resolve, reject) => {
    chrome.identity.getAuthToken({ interactive }, (token) => {
      if (chrome.runtime.lastError || !token) {
        reject(new Error((chrome.runtime.lastError && chrome.runtime.lastError.message) || "no token"));
      } else resolve(typeof token === "string" ? token : token.token);
    });
  });
}

async function tokenWithConsent() {
  try { return await getToken(false); }
  catch (e) { return await getToken(true); } // one-time consent
}

function removeToken(token) {
  return new Promise((resolve) => chrome.identity.removeCachedAuthToken({ token }, resolve));
}

function callFreeBusy(token, timeMin, timeMax) {
  return fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ timeMin, timeMax, items: [{ id: "primary" }] }),
  });
}

async function freebusy(timeMin, timeMax) {
  const key = timeMin + "|" + timeMax;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.busy;

  let token = await tokenWithConsent();
  let res = await callFreeBusy(token, timeMin, timeMax);
  if (res.status === 401) {
    await removeToken(token);
    token = await tokenWithConsent();
    res = await callFreeBusy(token, timeMin, timeMax);
  }
  if (!res.ok) throw new Error("freeBusy HTTP " + res.status);
  const data = await res.json();
  const cal = (data.calendars && data.calendars.primary) || {};
  if (cal.errors && cal.errors.length) throw new Error(cal.errors[0].reason || "calendar error");
  const busy = (cal.busy || []).map((b) => ({ start: b.start, end: b.end }));
  cache.set(key, { at: Date.now(), busy });
  return busy;
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === "settings") {
    self.BookingSettings.load().then(
      (settings) => sendResponse({ ok: true, settings }),
      (err) => sendResponse({ ok: false, error: String((err && err.message) || err).slice(0, 120) })
    );
    return true; // async response
  }
  if (!msg || msg.type !== "freebusy") return;
  freebusy(msg.timeMin, msg.timeMax).then(
    (busy) => sendResponse({ ok: true, busy }),
    (err) => sendResponse({ ok: false, error: String(err.message || err).slice(0, 120) })
  );
  return true; // async response
});
