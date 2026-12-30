---
title: Config
status: current
updated: 2026-12-09
---

The owner's rules for the cockpit. Change them freely: the views script reads the stages below from `scripts/stages.mjs`, so keep both in step (ask the agent to do it).

## Stages

| Stage | Meaning | Default probability |
|---|---|---|
| `lead` | Identified, no live conversation yet | 5% |
| `nurturing` | In touch, no identified project and no dated next step: keep warm | 10% |
| `talking` | Live conversation about a real need, even if the timing is weeks away (keep a dated next step) | 30% |
| `proposal` | Proposal or quote sent, scope and price being agreed | 60% |
| `mission` | Signed, mission in progress | 100% |
| `done` | Mission finished: closed, good for referrals and repeat business | 100% |
| `lost` | Went nowhere, or not a fit: closed | 0% |

- **Open pipeline** = `lead`, `nurturing`, `talking`, `proposal`. **Weighted** = `value_eur × probability` over those four.
- `mission` deals stay open: they still have commercial next steps (invoice, renewal, referral ask).
- `done` and `lost` are closed: set `closed` and `close_reason`, move the file to `deals/_closed/`.
- A `lead` or `nurturing` deal with no budget and no live conversation carries `value_eur: 0`. `TBD` means a real opportunity not sized yet.

## Next-step priorities

- **P1, do now**: overdue, or due within 2 days, or a deal in `talking` / `proposal` with no touch for 7+ days
- **P2, this week**: due by Sunday, or any open deal with no touch for 14+ days
- **P3, later**: everything else

## Hygiene flags (shown in the daily and the weekly review)

- Open deal with no `next_step` or no `next_step_due`
- `next_step_due` in the past
- `value_eur: TBD` from `talking` onward
- No touch for 21+ days and no dated next step: suggest a nudge, `nurturing`, or `lost`

## Handling overdue next steps

The daily sorts each overdue next step into one of these:

- **A. A draft is ready but not sent**: show it again, numbered, so the owner sends or drops it.
- **B. Waiting on the contact, follow-up due**: ask one choice per deal: nudge (the agent drafts it), nurture (stage `nurturing`, new date), or `lost`.
- **C. A meeting happened but the next step still points to it**: propose the update from the meeting notes (`meeting-notes` skill).
