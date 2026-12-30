---
name: dashboard
description: The visual cockpit, a private Claude artifact built from the cockpit files. Use at setup to create it, at the end of every run that changed the cockpit (sync, daily, update-deal, meeting-notes) to refresh it, when the owner asks to see it ("mon cockpit", "ouvre le cockpit", "mon dashboard"), when they paste a message that starts with "Depuis mon cockpit", and when they say they changed something on the page ("j'ai modifié une tâche", "j'ai coché").
---

# Dashboard

The page is a mirror of the files: never edit it by hand, and never change it without changing the files first.

## Publish or refresh

1. `node scripts/cockpit-views.mjs` writes `scratch/cockpit.html` (template: `scripts/cockpit-page.html`). The file is not committed.
2. Read `dashboard:` in `cockpit/state.md`.
   - **`none`**: publish `scratch/cockpit.html` as a new artifact, title "Mon cockpit", and write its link in `dashboard:`. Commit and push that change to `main`: without the link, the next session would create a second cockpit.
   - **a link**: get its current version, then publish `scratch/cockpit.html` as a new version of that same artifact, never a new one. On a version conflict (another run published meanwhile): `git pull origin main`, run the views again, get the current version, publish once more. A second failure → report it and stop.
   - **`off`**: the owner wants no visual cockpit. Skip the refresh.
   - **the artifact no longer exists** (the owner deleted it): say so, and ask whether they want a new one. No → write `dashboard: off`. In a scheduled run, just report it.
3. Read `scratch/cockpit.html` once, then publish it unchanged. It stays **private**: never share it or make it public, it holds the owner's client data.
4. This session can't publish artifacts → say so in one line and carry on. The Markdown views say the same thing.

Order in a run: files, views, lint, commit, push, then the page. A page that fails to publish never blocks the push.

## "Depuis mon cockpit"

The owner ticked, moved or answered things on the page and pasted the message it prepared. Lines:

- `fait : <deal or group>, <action>`: they did it. Record it with `update-deal` (History line, next step) or tick the task. If the action was waiting for someone's reply, look in Gmail for the reply or a nudge; nothing visible → ask what happened before recording it.
- `reporter au <date> : <deal or group>, <action>`: new due date for that next step or task. It is a new date, not a new action.
- `étape : <company>, de <stage> à <stage>`: they moved the deal. Apply it with `update-deal` (labels: `FR` in `scripts/cockpit-views.mjs`). To « Mission finie » or « Perdu », the deal closes: ask for the reason in one question if the files don't say it.
- `ok : <company>, <proposal>`: they accept that line of `## To confirm` in `cockpit/state.md`. Apply it with `update-deal` and remove the line. When ok is not enough (how a call went, which deal), ask that one question and keep the line until it is answered.
- `non : <company>, <proposal>`: they refuse it. Move the line to `## Answered no`.

Match each line on the files as they are now. A line that no longer matches (already handled since) → skip it and say so. Then, once for the whole message: `node scripts/cockpit-views.mjs`, `node scripts/lint.mjs`, commit `cockpit: answers from the page`, push to `main`, refresh the page, and answer in a few lines with the follow-ups you set.

## "J'ai modifié une tâche", with no message pasted

A click on the page changes no file: the change waits in the owner's browser until they paste the message. You cannot see it, not even in the published page.

1. `git pull origin main`, then look at the last commits on `cockpit/`. The change may already be there (pasted in another session, or edited in the file): say what you found and stop.
2. Nothing there → ask for the message, in one line: "Sur ton cockpit, clique sur « Copier pour Claude » dans la barre du bas, puis colle le message ici." If the bar is not there, nothing is waiting: ask them what they changed and apply it from their words.
3. Until you have the message or their words, never guess the change and don't publish the page again.
