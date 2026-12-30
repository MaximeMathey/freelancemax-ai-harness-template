---
name: inbox
description: The owner's email work on deals. Use for "des réponses ?", "qui m'a répondu ?", "relance X", "prépare un mail pour Y", "réponds à Z", and from the daily. Finds replies from open-deal contacts in Gmail, checks what the owner already sent, and prepares follow-ups and replies as Gmail drafts in the owner's voice. Never sends.
---

# Inbox

## Replies on open deals

1. Collect the contacts of open deals: `contact_email`, the People section, and the `domain` of each deal.
2. Search Gmail in the window (since `last_sync` in `cockpit/state.md`, or what the owner asks): `from:` each email or `@domain`, archived mail included (`-in:spam -in:trash`). Read whole threads: a reply can come in an old thread, from a colleague of the contact, or with the owner only in copy.
3. For each reply, one line: who, what they say, what it changes (a yes, a no, a new date, a question waiting on the owner), and the update proposed for the deal. Apply with `update-deal` once the owner agrees (in a `sync`: apply what its table allows).
4. Ignore newsletters, notifications and invoices from tools, unless the owner asks.

## What the owner already sent

Before calling any send or follow-up "to do", search `in:sent` since the step was set, matched on the contact and domain. Sent → record it (`update-deal`), don't list it.

## Drafting an email (follow-up, reply, first email)

1. **Know the intent before writing.** From the owner, the deal file or the meeting notes: to whom, why now, the one ask. If the reason to write now is not there, ask the owner; never invent a generic one ("je reviens vers toi").
2. Read `me/tone-of-voice.md` in full, the deal file (register tu / vous, history), and the last thread with this person.
3. Write it in the owner's voice: short, one ask, no booking link unless asked, no facts outside the files.
   - **Follow-up with no reply**: open on something useful or the live topic, one easy ask, a way out on the second nudge ("sinon pas de souci, je ne relancerai pas").
   - **Reply**: answer their question first, then the next step.
4. Run `review-outgoing`.
5. Create a **Gmail draft** (in the existing thread when there is one) and show the full text in chat, ready to copy. Save a copy in `cockpit/drafts/YYYY-MM-DD-<company>-<what>.md`.
6. Never send, even on "ok" or "go". Only if the owner explicitly asks to send that exact draft after seeing it.

## When the owner edits a draft

When a sync or a daily finds a sent email that started as a draft in `cockpit/drafts/`, compare the two. Each change in how it reads (shorter, another opening, a word they don't use) is a rule: add it to `me/tone-of-voice.md` (`tone-of-voice` skill, corrections) and say so in one line. A change of content (a price, a date) is not a rule.
