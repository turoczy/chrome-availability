# 🗓 Chrome Availability

A Chrome extension that dims the slots on Google Calendar booking pages that clash with your own calendar.

[Get it on the Chrome Web Store](https://chromewebstore.google.com/detail/chrome-availability/ngjdgamhbjanmoecdpmgmenmcapiiddp) · [Homepage](https://turoczy.github.io/chrome-availability/) · [Changelog](https://turoczy.github.io/chrome-availability/changelog/) · [Privacy policy](https://turoczy.github.io/chrome-availability/privacy/)

## Why

Someone sends you a Google Calendar appointment booking page. You scroll through their open slots. Google doesn't show you your own calendar alongside them the way Calendly does. So you pick a time, then find out you're already booked. This fixes that.

## What it does

- Greys out and strikes through the offered slots that overlap with your own Google Calendar.
- Shows a small chip in the corner: "Your calendar: 3 of 24 slots busy." You can dismiss it.
- Lets you set a gap between meetings and a max number of meetings per day. Slots past those limits are greyed out, too.
- Leaves every slot clickable. It warns. It doesn't block.

![A Google Calendar booking page with three slots greyed out and struck through, and a chip reading "Your calendar: 3 of 5 slots busy"](docs/images/booking-page.png)

## Settings

Click the Chrome Availability icon in Chrome's toolbar. Both settings start off.

- **Gap between meetings:** None, or 5 to 60 minutes. Say you have a meeting from 11:00 to 11:30 and want a 15-minute gap. The 11:30 slot is greyed out. So is any slot that would end less than 15 minutes before 11:00.
- **Max meetings per day:** Unlimited, or 1 to 10. Once a day reaches your max, the rest of its slots are greyed out.

The daily count is approximate. Google's free/busy data says when you're busy, not how many events you have. So each block of busy time counts as one meeting. Back-to-back meetings may count as one, and anything else marked busy counts, too.

## Privacy, in brief

- Reads free/busy times only, through the read-only `calendar.freebusy` scope. No event titles or details.
- Your calendar data is never stored. Results sit in memory for about five minutes. Only your two settings are saved, in Chrome on your computer.
- No analytics, no ads, no third parties. The only network call is to Google.

Full details: [privacy policy](https://turoczy.github.io/chrome-availability/privacy/).

## Install

### From the Chrome Web Store (easiest)

1. Open [Chrome Availability on the Chrome Web Store](https://chromewebstore.google.com/detail/chrome-availability/ngjdgamhbjanmoecdpmgmenmcapiiddp) and click **Add to Chrome**.
2. Open any Google Calendar booking page someone sent you. The first time, Google asks to let Chrome Availability see your free/busy times. Click **Allow**.

It updates itself. To remove it, right-click its icon and choose **Remove from Chrome**.

### From this repo

For anyone who'd rather run the code straight from GitHub. No coding needed. Takes about two minutes.

1. **Download it.** On this page, click the green **Code** button, then **Download ZIP**. Unzip it somewhere you'll leave it, like your Documents folder. (Chrome loads the extension from that folder, so don't delete it.)
2. **Open Chrome's extensions page.** Type `chrome://extensions` in the address bar and press Enter.
3. **Turn on Developer mode.** It's the switch in the top-right corner.
4. **Load it.** Click **Load unpacked** and pick the unzipped `chrome-availability` folder (the one with `manifest.json` in it).
5. **Pin it (optional).** Click the puzzle-piece icon in Chrome's toolbar and pin 🗓 Chrome Availability.
6. **Try it.** Open any Google Calendar booking page someone sent you. The first time, Google asks to let Chrome Availability see your free/busy times. Click **Allow**. Slots that clash with your calendar turn grey and get struck through. A small chip in the corner says how many.

It uses whatever Google account you're signed into Chrome with.

**Updating:** download the ZIP again, replace the folder, then click the reload arrow on Chrome Availability in `chrome://extensions`. (If you cloned with git instead: `git pull`, then reload.)

**Removing:** click **Remove** on Chrome Availability in `chrome://extensions`. To also revoke its calendar access, go to [myaccount.google.com/permissions](https://myaccount.google.com/permissions) and remove Chrome Availability.

**Something not working?** Make sure you're on a Google Calendar booking page (the address has `calendar.google.com/calendar/…/appointments/`). If the chip says it couldn't read your calendar, reload the page once. Still stuck? [Open an issue](https://github.com/turoczy/chrome-availability/issues).

You don't need your own Google Cloud setup to use it. The next section is only for people who want to run a separate copy under their own Google project.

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
- It reads the appointment length from the page text, finds the first and last slot, and asks the background service worker for free/busy over that range. A gap setting widens the range by the gap. A daily max widens it to whole days.
- The service worker gets a token through `chrome.identity` and sends one `POST` to `https://www.googleapis.com/calendar/v3/freeBusy` for your primary calendar. It caches the answer in memory for five minutes.
- Any slot whose time window overlaps a busy interval, or goes past your limits, gets dimmed and tagged.
- The settings live in the extension's own IndexedDB, which needs no extra permission.
- A `MutationObserver` watches the page, so slots that load later (next week, a different day) get checked too.

## Tests

```
npm test
```

That runs the unit tests for `lib.js` (duration parsing, overlap math, gap, and daily max). Use `npm test`, not a bare `node --test tests/`, which errors on Node 22. `tests/fixture.html` mimics the slot markup.

## Limitations

- Works only on Google Calendar appointment-schedule pages.
- Checks your primary calendar only.
- Reads the slot length from the page text. If it can't find one, it assumes 30 minutes.
- Uses Chrome's own Google sign-in (`chrome.identity`), so the account it checks is the one you approve.

## Feedback

Bugs and ideas: [open an issue](https://github.com/turoczy/chrome-availability/issues).

## License

[MIT](LICENSE) © 2026 Rick Turoczy. Use it, copy it, change it, share it. Just keep the copyright notice and credit.
