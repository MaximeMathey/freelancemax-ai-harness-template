---
name: update-deal
description: Record what happened with a prospect or client. Use when the owner says what happened ("call avec X ok, j'envoie la propale vendredi", "X a signé", "envoyé", "c'est fait", "nouveau lead : Y"), pastes an email, or another skill has a change to apply. Updates the deal file or tasks.md, regenerates the views, commits.
---

# Update a deal

## Steps

1. **Find the deal** in `cockpit/deals/` (match on company, contact or email domain). None, and it is a real opportunity → create it from `_template.md`. Not a deal (admin, content) → it is a task in `cockpit/tasks.md`.
2. **Update the frontmatter**: `stage`, `probability` (the default of `cockpit/config.md` unless the owner says otherwise), `value_eur`, `next_step`, `next_step_due`, `last_touch` (= the date it happened), and `what` / `when` / `budget` when this changes them. Unknown → `TBD`.
3. **Add one dated line to `## History`**: what happened and what was decided, in a few words. Durable facts (size, tools, who decides, tu or vous) go to Context / Offer / People.
4. **Set what follows.** Something sent → next step "Watch for <contact>'s reply" (in the owner's language: « Attendre la réponse de Camille »), 7 days later unless the owner gives a date. A meeting booked → stage `talking` at least, next step "Prepare the meeting" the day before. A draft of `cockpit/drafts/` that was sent → delete the file. Nothing follows → say so and ask if the deal should go to `nurturing` or `lost`.
5. **Tasks**: one task = one action. A done task is ticked `[x] ... | done: YYYY-MM-DD` and moved under "Done this week"; its follow-up is a new task.
6. **Closed**: `done` or `lost` → set `closed` (date) and `close_reason` (one line, the real reason), move the file to `cockpit/deals/_closed/`.
7. **Views, lint, commit** (skip when another skill called this one: it makes the commit): `node scripts/cockpit-views.mjs`, `node scripts/lint.mjs`, commit `cockpit: <company>, <short change>`, push to `main`, then refresh the visual cockpit (`dashboard` skill).
8. **Reply in 2 lines**: what changed, and the next step with its date. Ask only for what blocks the next step.

## Rules

- What the owner says they did is a fact: apply it now, never leave it for a later scan.
- From a sync or meeting notes: facts and dated next steps are applied; a stage change, a closing, a new value or a new deal waits for the owner's yes (table in the `sync` skill).
- If it is unclear which deal or task it closes, ask once.
