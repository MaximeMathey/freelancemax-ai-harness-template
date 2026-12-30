---
name: weekly-review
description: Friday weekly review with the owner. Use for "weekly", "/weekly", "revue de la semaine", "bilan de la semaine". Looks back at the week (numbers, deals that moved, tasks done), cleans the pipeline, and sets the top 5 for next week. Writes cockpit/journal/YYYY-Www.md.
---

# Weekly review

Week numbers are ISO weeks: this week = `W`, next week = `W+1`.

## Steps

1. **Run the daily first** (`daily` skill), so the files and views are current.
2. **Look back**, from `git log --since` the last weekly (`last_weekly` in `cockpit/state.md`) and the deal History lines dated this week:
   - Numbers: open pipeline and weighted (from `cockpit/pipeline.md`), deals created, signed, lost (with reason).
   - Moves: stage changes, one line each.
   - Tasks done.
3. **Clean the pipeline**, as numbered choices for the owner:
   - Deals with no touch for 21+ days and nothing planned: nudge, `nurturing`, or `lost`?
   - Next steps the owner has pushed back twice or more: do it, change it, or drop it?
   - Value `TBD` on deals in `talking` or `proposal`: a number now?
4. **Plan W+1**: the Top 5 (P1 first, then `proposal` and `talking` deals, then tasks due next week), one line each with the day it should happen.
5. **Voice**: list the rules added to `me/tone-of-voice.md` this week, so the owner can overturn one.
6. **Write** `cockpit/journal/YYYY-Www.md` with the frontmatter (`title`, `status: current`, `updated`) and the sections: Numbers, Moves, Done, Next week (Top 5), Decisions (the owner's answers), Notes. Move ticked tasks from `cockpit/tasks.md` into it.
7. **Apply the owner's answers** (`update-deal`), `node scripts/cockpit-views.mjs`, `node scripts/lint.mjs`, set `last_weekly` in `cockpit/state.md`, commit `weekly: YYYY-Www`, push.
8. **Reply** in under 12 lines: numbers in one line, the moves, the Top 5, then the cleaning choices numbered.
