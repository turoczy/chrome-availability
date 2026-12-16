# Chrome Web Store listing copy

Not published by GitHub Pages (only /docs is).

## Name (manifest "name"; keep under 45 chars)
Chrome Availability: Free/Busy Checker

## Short description (manifest "description"; max 132 chars)
See your Google Calendar free/busy on Google Calendar booking pages. Slots that clash with your calendar are greyed out.

## Category suggestion
Productivity

## Detailed description
Keyword-rich version (0.1.2, 2026-12-10; settings added for 0.2.0, 2026-12-16). Web Store spam rule: no keyword more than 5 times.

Booking a meeting on someone's Google Calendar booking page? Google shows you their open slots, but not your own availability. So you pick a time and only then find the conflict with a meeting you already have.

Chrome Availability adds your own free/busy to Google Calendar appointment schedule booking pages, the way Calendly shows your calendar next to the open times. Every slot that clashes with your Google Calendar is greyed out and struck through, so you can see at a glance which times actually work for you and avoid double-booking.

How it works
- Open a Google Calendar appointment booking page someone sent you.
- Chrome Availability checks the visible time slots against your own Google Calendar.
- Slots that conflict with your calendar are dimmed. A small chip shows how many are busy, for example "Your calendar: 3 of 24 slots busy." You can dismiss it.
- Every slot stays clickable. It warns you about scheduling conflicts. It never blocks you.

Set your own limits (optional)
- Gap between meetings: grey out slots that don't leave you time to recover, from 5 to 60 minutes.
- Max meetings per day: once a day is full, the rest of it is greyed out. The count is approximate, because it counts blocks of busy time.

Privacy first
- Uses only Google's read-only free/busy permission (calendar.freebusy). It sees when you're busy, not your event titles, guests, or details.
- Your events and busy times are never stored. Results stay in memory for about five minutes. Only your two settings are saved, on your computer.
- No analytics, no ads, no third parties. The only request goes to Google.
- Runs only on appointment booking pages.

Free and open source. Source code, install steps, and feedback: https://github.com/turoczy/chrome-availability
Homepage: https://turoczy.github.io/chrome-availability/
Privacy policy: https://turoczy.github.io/chrome-availability/privacy/

Chrome Availability is not affiliated with or endorsed by Google. Its use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.

## GitHub repo "About" (set on github.com, gear icon)
- Description: Chrome extension: see your own Google Calendar free/busy on Google Calendar appointment booking pages.
- Topics: chrome-extension, google-calendar, free-busy, appointment-scheduling, calendar, scheduling

## Single purpose statement
Show which time slots on a Google Calendar appointment booking page conflict with the user's own Google Calendar availability.

## Permission justifications
- **identity**: Obtains a Google OAuth access token (scope calendar.freebusy only) through chrome.identity so the extension can ask Google when the user is busy.
- **Content script on https://calendar.google.com/calendar/*appointments/***: Reads the visible slots on booking pages and dims the ones that conflict.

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
- Screenshots: at least 1, 1280x800 or 640x400 (up to 5). Needed: booking page with some slots greyed out and struck through, plus the chip.
- Small promo tile: 440x280. Needed.
- Marquee promo tile 1400x560: optional.
