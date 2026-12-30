---
title: Cockpit
status: current
updated: 2026-12-09
---

The owner's day-to-day sales and admin cockpit: the **pipeline** (every prospect and client) and the **next steps** (what to do now). Run by the agent in plain language.

## Files

| File | Role | Who edits |
|---|---|---|
| `deals/<company>.md` | **Source of truth** for each prospect or client: frontmatter + notes + history | agent or owner |
| `tasks.md` | Source of truth for actions *not* tied to a deal (admin, content, network) | agent or owner |
| `pipeline.md` | **Generated view** of all open deals | `scripts/cockpit-views.mjs` only |
| `next-steps.md` | **Generated view**: every deal's `next_step` + open tasks, ranked P1 / P2 / P3 | `scripts/cockpit-views.mjs` only |
| Visual cockpit | The same content as a private Claude artifact (link in `state.md`, `dashboard:`) | `dashboard` skill, from `scripts/cockpit-page.html` |
| `config.md` | Stages, probabilities, priority and hygiene rules | owner |
| `state.md` | When the last sync, daily and weekly ran, and what waits for the owner's answer (`## To confirm`) | agent |
| `drafts/` | Drafts the owner hasn't sent yet (`YYYY-MM-DD-<company>-<what>.md`) | agent |
| `journal/YYYY-Www.md` | One entry per weekly review | agent writes, owner amends |

Rule: **edit the source, then regenerate the views** (`node scripts/cockpit-views.mjs`).

## Deal files

Copy `deals/_template.md` and name it after the company in kebab-case (`acme.md`). One person without a company (a friend who could refer you): name it after the person.

- Dates ISO (`2026-12-15`), amounts in whole euros excl. VAT, unknowns `TBD` (never invented).
- Every change gets a dated line in `## History`, newest last.
- A deal that ends (`done`, `lost`): set `stage`, `closed` (date) and `close_reason`, and move the file to `deals/_closed/`.

## Tasks

`tasks.md`, one line per action:

```
- [ ] Send the invoice to Acme | due: 2026-12-15 | context: mission of November
```

Tick with `[x]` and add ` | done: YYYY-MM-DD`. **One task = one action**: when an action leads to a follow-up, tick it and create a new task, never rewrite the old one. The weekly review archives ticked tasks.

## How the owner uses it

- Nothing to say for a call with notes or a sent email: the `sync` skill logs it, morning and evening
- "Call with X went well, I send the proposal Friday" → `update-deal` skill
- "daily" / "what's on today?" → `daily` skill
- "I just had a call with X" (without waiting for the evening sync) → `meeting-notes` skill
- "Prepare my meeting with X" / "my week" → `calendar` skill
- "Any replies?" / "draft a follow-up to X" → `inbox` skill
- "Mets mon cockpit à jour" (applies the clicks made on the page), "Depuis mon cockpit : ..." (pasted from the page) → `dashboard` skill
- On Fridays, the daily includes the weekly review (`weekly-review` skill)
