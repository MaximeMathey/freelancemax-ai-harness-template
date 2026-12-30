---
name: tone-of-voice
description: Learn and apply how the owner writes. Use at setup ("apprends mon style", "analyse mes mails"), before drafting any email, message or post under the owner's name, and every time the owner corrects how a text reads ("trop long", "je ne dis jamais ça", "plus direct"). Builds and maintains me/tone-of-voice.md from emails the owner actually sent.
---

# Tone of voice

`me/tone-of-voice.md` is the single place where the owner's voice lives. Three modes.

## 1. Setup: learn the voice from real emails

1. Search Gmail `in:sent` over the last 6 months for emails the owner wrote to people outside their domain: prospects, clients, partners. Leave out one-word replies, forwards, automatic messages, and anything personal (family, bank, health, admin).
2. Read 20 to 30 of them, a mix of first emails, follow-ups, replies and recaps. If the owner has LinkedIn posts or messages they like, ask them to paste 3 to 5.
3. Note what is constant, with counts, not impressions:
   - tu or vous, and with whom;
   - greeting and first line (do they open on the ask, a warm line, context?);
   - sign-off and signature;
   - length (words per email by type) and sentence length;
   - recurring words and phrases, words never used;
   - punctuation habits: exclamation marks, emojis, lists, bold, ellipses;
   - how they ask (direct question, suggestion, slots).
4. Fill `me/tone-of-voice.md`: the voice in one paragraph, then each section with concrete rules ("opens with 'Hello <first name>,'", "first emails around 90 words"). Propose 2 to 5 emails as examples, word for word with one line of context each, and add only the ones the owner approves.
5. Show the owner a 5-line summary and ask what is off. Their answer becomes rules. Set `status: current`.

## 2. Apply: before any draft

- Read the whole file before writing, every time (rules change).
- Match the examples' length and voice more than any generic "good email" advice.
- Cut every tic in "AI tics to cut".
- Then hand the draft to `review-outgoing`.

## 3. Corrections: fast track

When the owner corrects how a text reads (or sends their own version instead of the draft):
1. Search the file: if a rule already covers it, sharpen that rule instead of adding a second one.
2. Write one imperative line under "Rules from corrections": `- Rule. (YYYY-MM-DD, context)`. Quote the owner's words when they say it best.
3. A starter tic the owner corrects moves to "Confirmed by the owner"; one they say is fine is deleted.
4. Their own sent version is a better example than any rule: offer to add it to Examples.
5. Commit `voice: <topic>` and push in the same turn, and tell the owner in one line: "Règle ajoutée : ...".

Keep the file short enough to read in full: merge rules that overlap, delete rules the owner overturns.
