---
title: Chrome Availability
---

# Chrome Availability

You get a link to someone's Google Calendar booking page. You pick a time. Then you realize you already have a meeting then. Chrome Availability fixes that: on those booking pages, it greys out and strikes through the slots that clash with your own Google Calendar. The slots stay clickable. It just tells you before you click.

**[Add it to Chrome from the Chrome Web Store](https://chromewebstore.google.com/detail/chrome-availability/ngjdgamhbjanmoecdpmgmenmcapiiddp).**

![A Google Calendar booking page with three slots greyed out and struck through, and a chip reading "Your calendar: 3 of 5 slots busy"](images/booking-page.png)

**New in 0.2.0:** set a gap between meetings and a max number of meetings per day. [See the changelog]({{ '/changelog/' | relative_url }}).

## How it works

1. You open a Google Calendar appointment-schedule booking page.
2. The extension reads which time slots are shown and how long each appointment is.
3. It asks Google one question: "When am I busy between the first and last of these slots?"
4. Any slot that overlaps a busy period gets dimmed and tagged. A small chip in the corner says how many slots are busy. You can dismiss it.

Want some breathing room? Click the extension's icon to set a gap between meetings or a max number of meetings per day. Slots past your limits get dimmed, too. (With either one on, the question to Google covers a little more time: the gap on each side, or the whole day.) The daily count is approximate, because Google only says when you're busy, not how many meetings you have.

The first time, Google asks you to approve access. After that, it just works.

## Permissions, and why

- **Google Calendar free/busy (read-only).** The extension asks for one Google permission: `calendar.freebusy`. It returns when you're busy and when you're free. No event titles, no guests, no descriptions, no locations. It's what lets the extension compare your calendar to the slots.
- **identity.** Lets Chrome handle the Google sign-in and hand the extension an access token.
- **No site access beyond the booking pages.** The free/busy request goes to Google's Calendar API, which allows it without any extra permission.
- **Booking pages only.** It runs only on `calendar.google.com/calendar/*appointments/*` pages.

## Privacy, short version

- It reads free/busy times for your primary calendar. Nothing else.
- Results are held in memory for about five minutes, then gone. Your calendar data is never saved to disk or sent to a server of mine. I don't have a server.
- Your two settings are saved in Chrome on your computer. That's all that's saved.
- No analytics. No ads. No third parties.
- The only network request goes to Google, over HTTPS.

The full version is on the [privacy policy page]({{ '/privacy/' | relative_url }}).

**Limited Use disclosure.** Chrome Availability's use and transfer to any other app of information received from Google APIs will adhere to [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Install and feedback

**[Get Chrome Availability on the Chrome Web Store](https://chromewebstore.google.com/detail/chrome-availability/ngjdgamhbjanmoecdpmgmenmcapiiddp).** Click **Add to Chrome**, open a booking page, and approve the calendar access once. Prefer to run it from the source? [Install it from GitHub](https://github.com/turoczy/chrome-availability#from-this-repo) in about two minutes. Bugs, questions, or ideas: [open an issue on GitHub](https://github.com/turoczy/chrome-availability/issues). The code is all there too.

Made by [Rick Turoczy](https://turoczy.co/).
