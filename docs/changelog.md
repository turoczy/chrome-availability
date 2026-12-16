---
title: Changelog
description: What's new in each version of Chrome Availability, the Chrome extension that shows your Google Calendar free/busy on booking pages.
permalink: /changelog/
---

# Changelog

What's new in Chrome Availability, newest first. [Back to the homepage]({{ '/' | relative_url }}).

New versions show up on GitHub first. They reach the Chrome Web Store once Google has reviewed them, and then Chrome updates the extension for you.

## 0.2.0 (December 16, 2026)

**Set your own limits.** Click the extension's icon in Chrome's toolbar to find two new settings. Both start off, so nothing changes until you pick something.

- **Gap between meetings.** Pick 5 to 60 minutes, and slots too close to another meeting are greyed out, before and after. If you have an 11:00 to 11:30 meeting and want a 15-minute gap, the 11:30 slot goes grey.
- **Max meetings per day.** Pick 1 to 10. Once a day is full, the rest of its slots are greyed out. The count is approximate, because Google only says when you're busy, not how many meetings you have.
- The chip in the corner now also says how many slots are past your limits.
- No new permissions. Your two settings are saved in Chrome on your computer, and your calendar data still isn't saved anywhere. The [privacy policy]({{ '/privacy/' | relative_url }}) has the details.

## 0.1.2 (December 10, 2026)

- A clearer name and description for the Chrome Web Store. No change to how the extension works.

## 0.1.1 (December 9, 2026)

The first version on the Chrome Web Store.

- One less permission. The extension no longer asks for access to googleapis.com, because it turned out not to need it.

## 0.1.0 (December 9, 2026)

The first version.

- Greys out and strikes through the slots on Google Calendar booking pages that clash with your own calendar.
- Shows a small chip in the corner with how many slots are busy.
- Leaves every slot clickable.
