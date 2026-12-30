---
name: setup
description: First-run setup of the harness with its owner. Use when the owner says "setup", "on commence", "installe-moi le harness", or when me/profile.md still has status stub. Interviews the owner, checks the Gmail, Google Calendar and Granola connectors, learns their tone of voice, imports their first deals and tasks, and deletes the examples.
---

# Setup

Goal: in about 20 minutes, the owner has a working cockpit with their real deals, and the agent knows who they are and how they write. Do it as a conversation, a few questions at a time, never a long form.

## Steps

1. **Check the repo.** Run `git remote -v` and ask the owner to confirm the GitHub repo is **private** (their pipeline and meeting notes will live in it). If it is public, stop and say so: they create a private copy first ("Use this template" → Private). Then `git config core.hooksPath .githooks` (the linter runs before each commit). In a Claude project, also check that this repository is attached to the project itself, not only to this thread, and that the project instructions hold the three rules of the README's install message (step 5: read `AGENTS.md`, follow the skill behind `/setup`, `/daily` and `/sync`, push the cockpit to `main`). Whatever is missing, add it, or have the project's main chat add it; if you can't, tell the owner where: Project settings > Environment for the repository, Project settings > General > Project instructions for the rules.

2. **Check the connectors.** Try one harmless read on each and report in one line per tool:
   - Gmail: search the last 3 sent emails (`in:sent`).
   - Google Calendar: list today's events.
   - Granola: list the meetings of the last 7 days.
   A tool that is missing is not a blocker: say what it adds and how to connect it (Claude's connector settings), and carry on. Granola's connector works on its free plan (own notes and summaries of the last 30 days, no transcripts); Business adds transcripts and the full history. Without Granola, the agent works from what the owner tells it after each call.

3. **Profile** (`me/profile.md`). Ask in 3 rounds of 2 to 4 questions: who they are and their offer; their ideal client and how they find clients; their rates and tools. Prefill what you can see first (email signature in sent mail, recurring meeting titles) and ask them to confirm instead of asking from scratch. Write the file, set `status: current`.

4. **Tone of voice.** Run the `tone-of-voice` skill, setup mode (it reads their sent emails). Show the result in 5 lines and ask what is off.

5. **First deals.** Delete `cockpit/deals/example-acme.md` and the example task in `cockpit/tasks.md`. Then build the real pipeline:
   - Ask: "Who are you talking to right now about a mission? Who is waiting for a proposal? Who are your current clients?"
   - Cross-check with the last 30 days of calendar events with external people and Granola meetings: suggest the ones they did not name ("I also see a call with X on 2026-12-02: a prospect?").
   - For each confirmed one, create `cockpit/deals/<company>.md` from `_template.md`, with the stage, the next step and its date. Unknowns stay `TBD`.
   - Ask for 3 to 5 open admin or content tasks for `tasks.md`, and rename its task groups in their language.

6. **First views.** `node scripts/cockpit-views.mjs`, then `node scripts/lint.mjs`. Show the P1 list.

7. **Morning and evening sync.** This is what keeps the cockpit current without them. Explain it in two lines, ask for the two times (default 08:00 and 18:30, weekdays, their time zone) and, on their yes, create the two scheduled tasks described at the end of the `sync` skill. If this session can't create scheduled tasks, give them the prompt to paste at claude.ai/code/routines (this repository, the three connectors, no others). 

   Optional, only if they ask to keep the full Granola notes in the repo: `scripts/granola-sync.mjs`. It needs the Business plan; they add the key as the repository secret `GRANOLA_API_KEY` themselves (never paste it in chat), and the repository variable `GRANOLA_SYNC` = `on` (without it the hourly job stays off and uses no Actions minutes).

8. **Commit and push to `main`**: set `last_sync`, `last_daily` and `last_weekly` in `cockpit/state.md` to now, commit `setup: first profile, voice and pipeline`, `git push origin HEAD:main`.

9. **The visual cockpit.** Run the `dashboard` skill: it creates the private artifact with their real deals and saves its link. Give them the link and tell them to bookmark it. In two lines: what is on it, and that what they tick or move is applied at the next sync, or right away when they write "mets mon cockpit à jour".

10. **First sync.** Run `/sync` once together, so they see what it does and the page refresh.

11. **Close.** Tell the owner what to remember: the sync runs on its own on weekdays, the cockpit link to see where they are, "/daily" in the morning to decide, "prépare-moi un mail pour X" when they need one.

## Rules

- Never copy an email body into `me/` without the owner's yes: examples in `tone-of-voice.md` are picked with them.
- Personal events and emails (family, health, bank) never go into the cockpit. When unsure, ask.
