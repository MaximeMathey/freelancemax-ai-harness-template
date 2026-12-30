---
name: review-outgoing
description: Cold re-read of any text before the owner sees it as ready to send (email, LinkedIn message, post, proposal, Gmail draft, cockpit/drafts file). A fresh reviewer that did not write the text checks it against me/tone-of-voice.md and fixes it, in a loop, until nothing breaks a rule. Mandatory for everything that leaves under the owner's name.
---

# Review outgoing

The writer can't judge its own text: it knows what it meant. A reviewer that never saw the drafting reads it the way the recipient will.

## Steps

1. **Mechanical checks** on the draft saved to a temp file:
   - `grep -n "—" draft.txt`: any em dash fails.
   - A booking link (calendly, cal.com, calendar.app.google...) fails unless the owner asked for one.
   - A `google.com/url?q=` redirect fails (copied from an old email): use the bare link.
   - `wc -w draft.txt`: over the length set in `me/tone-of-voice.md` fails unless the owner asked for a long text.
   Fix these first.

2. **Fresh reviewer.** Spawn a sub-agent (Agent tool) that has not seen the drafting. Give it only:
   - the draft, verbatim;
   - the intent in three lines: to whom (name, role, company, tu or vous), why now, the one ask;
   - the channel and language;
   - the files to read: `me/tone-of-voice.md`, `me/profile.md`, and the deal file.

   Its instructions: list every break of a rule as `rule → quoted words → fix`; flag any fact it can't trace to the files or the intent (never add facts); answer three checks in one line each: does it sound like the owner? does it read fast? does it give the reader a reason to answer? Return the full corrected text. It cuts and rephrases; it adds no ideas, sections or links.

3. **Loop.** Run step 1 and step 2 again on the corrected text, with a **new** reviewer each time. Stop when a pass finds nothing, or after 3 passes (then show what is still flagged).

4. **Show the owner** the full final text, ready to copy (or the Gmail draft), and one line: "Relu à froid : N passes, corrigé : <what changed>". If a reviewer said the text gives no reason to answer, say so plainly.

## Without a sub-agent

A session that can't spawn one does a separate pass itself: re-read `me/tone-of-voice.md` from the top, then read the draft as the recipient, line by line. Say "relu sans sous-agent".
