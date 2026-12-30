---
name: calendar
description: The owner's agenda and meeting prep. Use for "mon agenda", "qu'est-ce que j'ai cette semaine ?", "prépare mon rdv avec X", "brief me before my call", "trouve un créneau pour Y", and from the daily for today's meetings. Reads Google Calendar, links each meeting to its deal, prepares a brief, finds meetings with no notes. Never creates, accepts, moves or deletes an event without the owner's yes.
---

# Calendar

## Agenda (today or this week)

1. List the events in the window from Google Calendar (the owner's time zone).
2. Keep meetings with someone outside the owner's own domain; drop personal blocks, focus time and declined events.
3. Link each one to a deal in `cockpit/deals/` by attendee email, domain, name or company.
4. Answer one line per meeting: time, who, company, deal stage (or "not in the pipeline"), and "prep ready on request" for prospects.
5. Flag what the owner should know: a meeting with a prospect whose deal has no next step pointing to it, two meetings that overlap, a client meeting with an unpaid invoice task open.

## Meeting prep

For "prépare mon rdv avec X" (or every prospect meeting of the day when the owner asks):

1. Read the deal file (Context, Offer, People, the last 5 History lines).
2. Read the last meetings with these people in Granola (or `sources/`) and the last email thread with them in Gmail.
3. Write a brief, under 15 lines:
   - Who: names, roles, who decides, tu or vous.
   - Where we are: stage, what was said last time, what they are waiting for from the owner.
   - Goal of this meeting: one line (move to proposal, get the budget, get a yes).
   - 3 questions to ask, from what is still `TBD` in the deal (budget, timing, decision process first).
   - Watch out: objections or open points from previous calls.
4. No facts that are not in the files or the notes. If the deal is thin, say so and give the discovery questions.

## Meetings with no notes

Past meetings in the window, with an external person, and no Granola note: list them and ask the owner in one line each how it went, then record the answers with `update-deal`.

## Finding a slot or booking

- Find free slots from the calendar (the owner's working hours from `me/profile.md`, else 9:00 to 18:00 on weekdays) and propose 2 or 3 in the draft email.
- Creating, moving, accepting, declining or deleting an event: show the exact event (title, date, time, guests) and wait for an explicit yes on it. Never invite people on your own.
