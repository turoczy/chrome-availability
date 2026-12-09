# Chrome Availability

Chrome extension (Manifest V3, vanilla JS, no build step). On Google Calendar appointment-schedule booking pages, it dims the offered time slots that clash with your own Google Calendar and tags them "Busy for you". Slots stay clickable.

Extension ID (stable, from the key in manifest.json): `mafcbnabcopkhabcgadipfcjbopnnhka`

## Privacy
- Uses only the read-only `calendar.freebusy` scope: busy/free intervals, no event titles or details.
- Nothing is stored except a 5-minute in-memory cache in the service worker.
- No analytics. The only network call is the freeBusy request to googleapis.com.

## Setup
1. Google Cloud Console: pick or create a project, enable the Google Calendar API, set up the OAuth consent screen (External, Testing; add yourself as a test user; add scope `calendar.freebusy`). Credentials > Create credentials > OAuth client ID > Application type "Chrome Extension" > Item ID = `mafcbnabcopkhabcgadipfcjbopnnhka`. Copy the client ID into `manifest.json` (`oauth2.client_id`).
2. chrome://extensions > Developer mode > Load unpacked > this folder.
3. Open a booking page (calendar.google.com/calendar/*appointments/* or a calendar.app.google short link). The first load asks for one-time consent.

## Tests
`npm test` (`node --test tests/*.test.mjs`; bare `node --test tests/` errors on Node 22) runs the lib.js unit tests. tests/fixture.html mimics the slot markup.

key.pem is the private key behind the extension ID. It is git-ignored; keep it if you want the same ID later.
