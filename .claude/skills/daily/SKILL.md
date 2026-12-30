---
name: daily
description: The owner's daily review. Use when the owner says "daily", "/daily", "what's on today?", "qu'est-ce que j'ai aujourd'hui ?", "quoi de neuf ?". Pulls today's agenda, new meeting notes and email replies, drops what the owner already did, and returns a short numbered list to act on. Applies nothing before the owner answers.
---

# Daily

The owner reads this on their phone over coffee. Short, numbered, actionable. Never list as "to do" something they already did.

## Window

From `last_daily` in `cockpit/state.md` to now (the last 24 hours if it says `never`; on a Monday, since Friday morning).

## Steps

1. **Sync.** `git pull`. Read `me/profile.md`, every file in `cockpit/deals/` (not `_closed/`, not `_template.md`) and `cockpit/tasks.md`.

2. **Views.** `node scripts/cockpit-views.mjs`. Take the P1 items from `cockpit/next-steps.md`, plus anything due in the next 2 days worth preparing.

3. **Done-check every action the owner owns** (send, email, follow-up, reply, intro, booking), whatever its due date:
   - Gmail `in:sent after:<last_touch or the date the step was set>`: one broad search, then match each item on the contact's name, email or company domain.
   - Calendar: an event the contact booked (or a "booked" confirmation email) replaces a "follow up" step.
   - Found → it is done: drop it from the list, and prepare the History line and the next step (`update-deal`) to apply after the owner answers.
   - LinkedIn, WhatsApp, phone: invisible. Say "no trace visible", never "not done".

4. **What happened since the last daily.**
   - **Meetings**: Granola meetings in the window (or new `sources/granola-*.md` files if the sync runs). For each one matched to a deal, prepare the update with the `meeting-notes` skill (proposal only, nothing applied yet). Calendar meetings with external people and no notes: ask how they went.
   - **Replies**: Gmail inbox in the window, matched on the open deals' contacts and domains (read whole threads: a reply can sit in an older thread). A reply that changes a deal (yes, no, new date, a question waiting on the owner) is a decision.
   - **Today's agenda**: `calendar` skill, today. One line per meeting with an external person, and "prep ready on request" for prospects.

5. **Overdue next steps**: sort them as `cockpit/config.md` says (A draft not sent, B waiting on the contact, C meeting done). B items: one choice per deal (nudge / nurture / lost), at most 5 a day, oldest first.

6. **Answer**, in the owner's language, under 20 lines:
   1. **Decisions**, numbered so the owner can answer "1 ok, 2 non, 3 relance": replies that change a deal, meeting updates, done-checks, overdue choices.
   2. **Today**: the agenda in one line per meeting.
   3. **To do today**: P1, at most 6, most important first.
   4. One line on what was dropped as already done, so the owner sees the check ran.
   5. Hygiene in one line (`cockpit/pipeline.md`, section Hygiene), only if something is flagged.

7. **Apply the answers.** On each decision: `update-deal` (or tick the task). A "nudge" → draft it with the `inbox` skill (never send). Then `node scripts/cockpit-views.mjs`, `node scripts/lint.mjs`, set `last_daily` in `cockpit/state.md` to now, commit `daily: YYYY-MM-DD`, push.

## Rules

- Build the list from the files after the pull, never from memory or an earlier conversation.
- When the owner says an item was already done, it is a miss of step 3: say so and record it (`update-deal`).
- Unattended run (scheduled, nobody answering): do steps 1 to 6, apply only the done-checks of step 3 (the owner's own sent emails are facts), and leave the rest as decisions for the next conversation.
