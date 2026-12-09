# 🗓 Chrome Availability

A Chrome extension that dims the slots on Google Calendar booking pages that clash with your own calendar.

[Homepage](https://turoczy.github.io/chrome-availability/) · [Privacy policy](https://turoczy.github.io/chrome-availability/privacy/)

## Why

Someone sends you a Google Calendar appointment booking page. You scroll through their open slots. Google doesn't show you your own calendar alongside them the way Calendly does. So you pick a time, then find out you're already booked. This fixes that.

## What it does

- Greys out and strikes through the offered slots that overlap with your own Google Calendar.
- Shows a small chip in the corner: "Your calendar: 3 of 24 slots busy." You can dismiss it.
- Leaves every slot clickable. It warns. It doesn't block.

![A Google Calendar booking page with three slots greyed out and struck through, and a chip reading "Your calendar: 3 of 5 slots busy"](docs/images/booking-page.png)

## Privacy, in brief

- Reads free/busy times only, through the read-only `calendar.freebusy` scope. No event titles or details.
- Nothing is stored. Results sit in memory for about five minutes.
- No analytics, no ads, no third parties. The only network call is to Google.

Full details: [privacy policy](https://turoczy.github.io/chrome-availability/privacy/).

## Install

**From the Chrome Web Store:** link TBD.

**From source:**

1. Clone this repo.
2. Open `chrome://extensions` and turn on Developer mode.
3. Click Load unpacked and pick the repo folder.
4. Open a booking page. The first time, Google asks you to approve free/busy access.

Heads up: the OAuth client ID in `manifest.json` belongs to the published extension. If it's still in "Testing" mode at Google, only approved test users can sign in. To avoid that, run your own copy (next section).

## Run your own copy

1. In the Google Cloud Console, create or pick a project and enable the Google Calendar API.
2. Set up the OAuth consent screen. Add the scope `https://www.googleapis.com/auth/calendar.freebusy`. While it's in Testing, add yourself as a test user.
3. Generate your own key so you get your own extension ID: `openssl genrsa -out key.pem 2048`. The `key.pem` file is git-ignored. Keep it if you want the same ID later.
4. Get the public key for the manifest: `openssl rsa -in key.pem -pubout -outform DER | openssl base64 -A`. Put the result in the `key` field of `manifest.json`. (Or delete the `key` field and use whatever ID Chrome assigns when you load it unpacked.)
5. Load the extension unpacked and copy its ID from `chrome://extensions`.
6. In Credentials, create an OAuth client ID. Application type: Chrome Extension. Item ID: your extension ID.
7. Put that client ID in `manifest.json` under `oauth2.client_id`. Reload the extension.

## How it works

- The content script runs only on `https://calendar.google.com/calendar/*appointments/*` pages.
- Each slot on the page is a `button` with a `data-date-time` attribute (epoch milliseconds). The script collects them.
- It reads the appointment length from the page text, finds the first and last slot, and asks the background service worker for free/busy over that range.
- The service worker gets a token through `chrome.identity` and sends one `POST` to `https://www.googleapis.com/calendar/v3/freeBusy` for your primary calendar. It caches the answer in memory for five minutes.
- Any slot whose time window overlaps a busy interval gets dimmed and tagged.
- A `MutationObserver` watches the page, so slots that load later (next week, a different day) get checked too.

## Tests

```
npm test
```

That runs the unit tests for `lib.js` (duration parsing, overlap math). Use `npm test`, not a bare `node --test tests/`, which errors on Node 22. `tests/fixture.html` mimics the slot markup.

## Limitations

- Works only on Google Calendar appointment-schedule pages.
- Checks your primary calendar only.
- Reads the slot length from the page text. If it can't find one, it assumes 30 minutes.
- Uses Chrome's own Google sign-in (`chrome.identity`), so the account it checks is the one you approve.

## Feedback

Bugs and ideas: [open an issue](https://github.com/turoczy/chrome-availability/issues).

## License

TBD.
