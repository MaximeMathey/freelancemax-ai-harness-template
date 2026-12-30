---
name: weekly-review
description: The Friday part of the daily, not run on its own. Called by the `daily` skill on Fridays (or on the first daily after a missed Friday). Looks back at the week (numbers, deals that moved, tasks done), cleans the pipeline, and sets the top 5 for next week. Writes cockpit/journal/YYYY-Www.md.
---

# Weekly review

Part of the Friday daily: same conversation, one numbered list of decisions, one commit.

Week numbers are ISO weeks: `W` is the week reviewed, `W+1` the one after. When a missed Friday is caught up the following week, `W` stays the missed week.

## Steps

1. **Start from the daily** that is running: files and views are current, its decisions are listed first.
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
6. **Show it**, in under 12 lines after the daily's own list: numbers in one line, the moves, the Top 5, then the cleaning choices, numbered after the daily's decisions. Wait for the answers.
7. **Write** `cockpit/journal/YYYY-Www.md` with the frontmatter (`title`, `status: current`, `updated`) and the sections: Numbers, Moves, Done, Next week (Top 5), Decisions (the owner's answers), Notes. Move ticked tasks from `cockpit/tasks.md` into it.
8. **Tidy**: delete the lines of `## Answered no` older than 30 days, and the files of `cockpit/drafts/` whose email was sent or dropped.
9. Set `last_weekly` in `cockpit/state.md`. The daily's last step applies the answers and makes the one commit for both.
