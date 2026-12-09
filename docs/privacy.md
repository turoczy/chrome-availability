---
title: Privacy Policy
permalink: /privacy/
---

# Chrome Availability Privacy Policy

Effective date: 2026-12-09

Chrome Availability is a Chrome extension by Rick Turoczy. It dims time slots on Google Calendar appointment booking pages when they clash with your own calendar. This page explains what it touches and what it does with it. [Back to the homepage]({{ '/' | relative_url }}).

## Data the extension accesses

Only your Google Calendar free/busy information for your primary calendar, over the time range of the slots shown on the booking page. This comes through a single read-only Google permission, `https://www.googleapis.com/auth/calendar.freebusy`. It tells the extension when you are busy and when you are free. It does not include event titles, descriptions, guests, locations, or any other event details.

The extension also reads the booking page itself (the visible time slots and the appointment length) so it knows which slots to check. It runs only on `https://calendar.google.com/calendar/*appointments/*` pages.

## How the data is used

To compare your busy times to the slots on the page, so it can dim and tag slots that overlap. That is the only use. It is not used for advertising, profiling, or anything else.

## Storage and retention

Busy intervals are kept in memory in the extension's background process for about five minutes, so reloading the page doesn't re-ask Google. After that they are discarded, and they are lost whenever the browser closes the process. The extension does not write your calendar data to disk, browser storage, or any server.

Google sign-in is handled by Chrome's identity system. The access token is managed by Chrome, not stored by the extension.

## Sharing

None. Your data is not sold, shared, or transferred to anyone. There are no analytics, no ads, and no third-party services. I have no server that receives your data. No human reads your data.

## Security

The only network request the extension makes is an HTTPS request to Google's Calendar API (`https://www.googleapis.com/calendar/v3/freeBusy`) to fetch your free/busy times.

## Your controls

- Remove the extension at any time from `chrome://extensions`.
- Revoke its access to your Google account at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).
- Dismiss the on-page chip with its x button.

## Children

Chrome Availability is not directed at children and is not intended for anyone under 13.

## Google API Services User Data Policy

Chrome Availability's use and transfer to any other app of information received from Google APIs will adhere to [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Changes

If this policy changes, I'll update this page and the effective date. The history is in the [GitHub repository](https://github.com/turoczy/chrome-availability).

## Contact

Questions or concerns: [open an issue](https://github.com/turoczy/chrome-availability/issues).
