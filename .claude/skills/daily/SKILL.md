---
name: daily
description: The owner's daily review, with the weekly review included on Fridays. Use when the owner says "daily", "/daily", "what's on today?", "qu'est-ce que j'ai aujourd'hui ?", "quoi de neuf ?", "weekly", "bilan de la semaine". Pulls today's agenda, new meeting notes and email replies, drops what the owner already did, and returns a short numbered list to act on. Applies nothing new before the owner answers.
---

# Daily

The owner reads this on their phone over coffee. Short, numbered, actionable. Never list as "to do" something they already did.

## Window

The morning and evening `sync` keeps the files current. The daily covers what is left: everything since `last_sync` in `cockpit/state.md` (since `last_daily` when no sync has run; the last 24 hours when both say `never`).

## Steps

1. **Get the latest.** `git pull origin main`. Read `me/profile.md`, every file in `cockpit/deals/` (not `_closed/`, not `_template.md`) and `cockpit/tasks.md`. Apply the clicks waiting on the visual cockpit (`dashboard` skill): the owner already decided them, so they are not asked again. Any found → commit, push and delete them now.

2. **Views.** `node scripts/cockpit-views.mjs`. Take the P1 items from `cockpit/next-steps.md`, plus anything due in the next 2 days worth preparing.

3. **Done-check every action the owner owns** (send, email, follow-up, reply, intro, booking), whatever its due date:
   - Gmail `in:sent after:<last_touch or the date the step was set>`: one broad search, then match each item on the contact's name, email or company domain.
   - Calendar: an event the contact booked (or a "booked" confirmation email) replaces a "follow up" step.
   - Found → it is done: drop it from the list, and prepare the History line and the next step (`update-deal`) to apply after the owner answers.
   - LinkedIn, WhatsApp, phone: invisible. Say "no trace visible", never "not done".

4. **What happened since the last daily.**
   - **Already in the files**: the History lines and tasks added since `last_daily`, one line per deal.
   - **To confirm**: every line under `## To confirm` in `cockpit/state.md` is a decision.
   - Then, only for the window above:
   - **Meetings**: Granola meetings in the window (or new `sources/granola-*.md` files if the sync runs). For each one matched to a deal, prepare the update with the `meeting-notes` skill (proposal only, nothing applied yet). Calendar meetings with external people and no notes: ask how they went.
   - **Replies**: Gmail inbox in the window, matched on the open deals' contacts and domains (read whole threads: a reply can sit in an older thread). A reply that changes a deal (yes, no, new date, a question waiting on the owner) is a decision.
   - **Today's agenda**: `calendar` skill, today. One line per meeting with an external person, and "prep ready on request" for prospects.

5. **Overdue next steps**: sort them as `cockpit/config.md` says (A draft not sent, B waiting on the contact, C meeting done). B items: one choice per deal (nudge / nurture / lost), at most 5 a day, oldest first.

6. **Answer**, in the owner's language, under 20 lines (the Friday review comes on top):
   1. **Decisions**, numbered so the owner can answer "1 ok, 2 non, 3 relance": replies that change a deal, meeting updates, done-checks, overdue choices.
   2. **Today**: the agenda in one line per meeting.
   3. **To do today**: P1, at most 6, most important first.
   4. One line on what was dropped as already done, so the owner sees the check ran.
   5. Hygiene in one line (`cockpit/pipeline.md`, section Hygiene), only if something is flagged.

7. **On Fridays, the week.** Add the `weekly-review` skill to the same conversation, after the decisions. Also when `last_weekly` is more than 7 days old (a missed Friday), or when the owner asks for it ("weekly") on another day.

8. **Apply the answers.** On each decision: `update-deal` (or tick the task), and remove its line from `## To confirm`; a no moves it to `## Answered no`. A "nudge" → draft it with the `inbox` skill (never send). Then `node scripts/cockpit-views.mjs`, `node scripts/lint.mjs`, set `last_daily` in `cockpit/state.md` to now (not `last_sync`: the sync keeps its own window), commit `daily: YYYY-MM-DD`, push to `main`, refresh the visual cockpit (`dashboard` skill).

## Rules

- Build the list from the files after the pull, never from memory or an earlier conversation.
- When the owner says an item was already done, it is a miss of step 3: say so and record it (`update-deal`).
- Nobody there to answer (a scheduled run): that is the `sync` skill, not the daily.
