# Chrome Web Store listing copy

Not published by GitHub Pages (only /docs is).

## Name
Chrome Availability

## Short description (max 132 chars)
Dims Google Calendar booking-page time slots that clash with your own calendar, so you see conflicts before you click.

## Category suggestion
Productivity

## Detailed description
Ever pick a time on someone's Google Calendar booking page and only then realize you already have a meeting then?

Chrome Availability checks the offered slots against your own Google Calendar and dims the ones that clash. Each one gets a small "Busy for you" tag. The slots stay clickable. You're just warned first.

How it works
- Open a Google Calendar appointment-schedule booking page.
- The extension asks Google when you're busy across the visible slots.
- Clashing slots are dimmed and tagged. A small chip shows how many are busy (you can dismiss it).

Privacy
- Uses only the read-only Google Calendar free/busy permission. It sees when you're busy, not event titles or details.
- Results are kept in memory for about five minutes. Nothing is saved or sent to any server of mine.
- No analytics, no ads, no third parties.

Privacy policy: https://turoczy.github.io/chrome-availability/privacy/
Homepage: https://turoczy.github.io/chrome-availability/
Source and feedback: https://github.com/turoczy/chrome-availability

Chrome Availability's use and transfer to any other app of information received from Google APIs will adhere to Google API Services User Data Policy, including the Limited Use requirements.

## Single purpose statement
Show which time slots on a Google Calendar appointment booking page conflict with the user's own Google Calendar availability.

## Permission justifications
- **identity**: Obtains a Google OAuth access token (scope calendar.freebusy only) through chrome.identity so the extension can ask Google when the user is busy.
- **Host permission https://www.googleapis.com/***: Needed to make the one request to https://www.googleapis.com/calendar/v3/freeBusy. No other host is contacted.
- **Content script on https://calendar.google.com/calendar/*appointments/***: Reads the visible slots on booking pages and dims the ones that conflict.
- **storage**: DECLARED IN manifest.json BUT NOT USED by any code. Remove it from the manifest before submitting, and delete this item.

## Data usage disclosures (Privacy practices tab)
Answered per what the code does. Re-check against the form's current wording at submission.
- Personally identifiable information: No (not collected).
- Health information: No.
- Financial and payment information: No.
- Authentication information: No. The OAuth token is handled by Chrome (chrome.identity) and used only for the Google request; the extension does not collect or store credentials. If the form asks about tokens, re-read its definition before answering.
- Personal communications: No.
- Location: No.
- Web history: No.
- User activity: No.
- Website content: Arguably yes. The content script reads the slots and appointment length on the booking page. Not transmitted anywhere. Check the form's definition before answering.
- Other user data handled: Google Calendar free/busy times (read-only), processed in memory, not stored or transferred.

Certifications (all true as written):
- I do not sell or transfer user data to third parties, outside of the approved use cases.
- I do not use or transfer user data for purposes unrelated to the item's single purpose.
- I do not use or transfer user data to determine creditworthiness or for lending purposes.

Privacy policy URL: https://turoczy.github.io/chrome-availability/privacy/

Note: Chrome's user data policy says the disclosure and consent must be shown inside the extension, not only in a policy document. Google's OAuth consent screen covers the permission request. Decide whether anything more is needed in the extension UI.

## Assets required
- Icon 128x128: exists at icons/icon128.png
- Screenshots: at least 1, 1280x800 or 640x400 (up to 5). Needed: booking page with some slots dimmed and tagged "Busy for you", plus the chip.
- Small promo tile: 440x280. Needed.
- Marquee promo tile 1400x560: optional.
