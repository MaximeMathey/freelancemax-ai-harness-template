---
name: meeting-notes
description: Turn a meeting into cockpit updates. Use after a call ("j'ai eu un call avec X", "résume mon rdv avec Y", "mets à jour après le call"), from the sync and the daily for meetings since the last run, or when the owner pastes notes or a transcript. Reads the Granola notes (connector, or sources/ when the sync runs), updates the deal, creates tasks, and drafts a recap email.
---

# Meeting notes

## 1. Find the meeting

In this order, stop at the first that has it:
1. `sources/granola-*.md` (only if the optional sync runs): search by date and title.
2. The Granola connector: search meetings by participant, company or date, then read the meeting (summary + the owner's private notes). Read the transcript only for what the summary leaves out (a figure, a date, who said yes). On Granola's free plan the connector gives no transcript and only the last 30 days: work from the summary, and ask the owner for what is missing.
3. Notes the owner pastes in chat. Long pasted notes or transcripts are landed first as `sources/notes-YYYY-MM-DD-<company>.md`, then read.

Skip notes in a Granola folder named "Perso" (or anything plainly personal): they never feed the cockpit.

## 2. Extract

From the notes, only what was said, never guessed:
- **Facts**: their need, timing, budget, tools, who decides, who else is involved, tu or vous.
- **Decisions**: what was agreed, by whom.
- **Next steps**, each with an owner and a date: the owner's ("send the proposal Friday" → a date), and theirs ("they come back after their board on 2026-12-18").
- **Signals**: an objection, a price reaction, a competitor named.

## 3. Update the cockpit

Through the `update-deal` skill:
- Match the meeting to a deal by attendee email, domain, name or company. No match and it is a prospect → create the deal (stage `talking` if a real need was discussed, otherwise `lead`). Not a prospect (a peer, a partner, a friend) → ask the owner before creating anything.
- History line: date, meeting, the decisions in a few words. No long quotes.
- Next step and date from the meeting. Stage changes only when the notes state it plainly (they said yes → `mission`; proposal asked → stays `talking` with "Send the proposal" as the next step).
- Each extra action for the owner becomes a task (one task = one action).

When the owner asked for it in the conversation, apply directly. From the `sync`, apply what its table says and leave the rest to confirm. From the daily, show it as a numbered proposal first.

## 4. Recap draft (when there is a next step on their side or a proposal to send)

Draft the follow-up email the owner would send:
- Read `me/tone-of-voice.md` in full first, and the contact's register in the deal file.
- What we agreed, what happens next and when, one ask. Short (`tone-of-voice.md` lengths).
- No booking link unless the owner asks.
- Run `review-outgoing`, then create it as a **Gmail draft** in the meeting's email thread when there is one (never send). Save a copy in `cockpit/drafts/YYYY-MM-DD-<company>-recap.md`.

When the owner called this skill directly (not the sync or the daily): `node scripts/cockpit-views.mjs`, `node scripts/lint.mjs`, commit `cockpit: <company>, meeting notes`, push to `main`, refresh the visual cockpit (`dashboard` skill).

## 5. Reply

In 4 lines max: what changed in the deal, the next step and date, the tasks created, and "recap draft ready in Gmail" if any.
