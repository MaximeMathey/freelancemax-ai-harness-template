#!/usr/bin/env node
/**
 * Optional: Granola -> sources/ sync, run hourly by GitHub Actions.
 *
 * Without it, the agent reads your meetings through the Granola connector (MCP), which is enough
 * for most people. With it, every meeting also lands in the repo as a Markdown file, so the
 * agent keeps a record that does not depend on the connector, and any AI can read it later.
 *
 * Lands each new note (summary, your private notes, transcript) as:
 *   sources/granola-YYYY-MM-DD-<slug>-<note_id>.md            (business)
 *   sources/personal/granola-YYYY-MM-DD-<slug>-<note_id>.md   (personal)
 * A note in a Granola folder named "Perso", "Personal" or "Personnel" (or the names in
 * GRANOLA_PERSONAL_FOLDERS, comma-separated) goes to sources/personal/, which the cockpit never reads.
 *
 * - Needs a Granola API key in the repository secret GRANOLA_API_KEY (never commit it).
 *   The workflow only runs once the repository variable GRANOLA_SYNC is set to "on".
 * - sources/ is append-only: a note already landed (same note_id) is never rewritten.
 *   Notes without a summary yet are retried at the next run.
 * - Window: notes created in the last GRANOLA_LOOKBACK_DAYS days (default 3).
 * - OWNER_NAME (default "Me") labels your lines in the transcript; TZ_NAME (default Europe/Paris) sets dates.
 *
 * Usage: GRANOLA_API_KEY=grn_... node scripts/granola-sync.mjs
 */
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const API = process.env.GRANOLA_API_BASE || "https://public-api.granola.ai/v1";
const KEY = process.env.GRANOLA_API_KEY;
const DAYS = Number(process.env.GRANOLA_LOOKBACK_DAYS || 3);
const DIR = "sources";
const PERSONAL_DIR = join(DIR, "personal");
const PERSONAL_FOLDERS = (process.env.GRANOLA_PERSONAL_FOLDERS || "perso,personal,personnel")
  .split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
const isPersonal = (n) => (n.folder_membership || []).some((f) => PERSONAL_FOLDERS.includes(String(f.name || "").trim().toLowerCase()));

if (!KEY) {
  console.log("GRANOLA_API_KEY is not set: nothing to sync (optional feature, see README).");
  process.exit(0);
}

async function get(path) {
  const res = await fetch(API + path, { headers: { Authorization: `Bearer ${KEY}` } });
  if (res.status === 404 || res.status === 413) return { status: res.status };
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status} ${await res.text()}`);
  return { status: res.status, body: await res.json() };
}

const TZ = process.env.TZ_NAME || "Europe/Paris";
const OWNER = process.env.OWNER_NAME || "Me";
const parisDate = (iso) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(iso));
const parisTime = (iso) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const slug = (s) =>
  (s || "meeting").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "meeting";

function speakerLabel(sp = {}) {
  if (sp.name) return sp.name;
  if (sp.attribution === "me") return OWNER;
  if (sp.attribution === "them") return "Them";
  return sp.diarization_label || (sp.source === "microphone" ? "Mic" : "Speaker");
}

async function fullTranscript(id) {
  const items = [];
  let cursor = null;
  do {
    const q = `?page_size=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
    const { body } = await get(`/notes/${id}/transcript${q}`);
    items.push(...(body?.transcript || []));
    cursor = body?.hasMore ? body.cursor : null;
  } while (cursor);
  return items;
}

function render(n, transcript) {
  const when = n.calendar_event?.scheduled_start_time || n.created_at;
  const lines = [];
  lines.push(`# ${n.title || "Untitled meeting"}`, "");
  lines.push(`- Source: Granola note \`${n.id}\` — ${n.web_url || "(no link)"}`);
  lines.push(`- Date: ${parisDate(when)} ${parisTime(when)} (${TZ})`);
  if (n.calendar_event?.event_title) lines.push(`- Calendar event: ${n.calendar_event.event_title}`);
  const people = (n.attendees || []).map((a) => (a.name ? `${a.name} <${a.email}>` : a.email));
  const invitees = (n.calendar_event?.invitees || []).map((i) => i.email).filter((e) => !people.some((p) => p.includes(e)));
  if (people.length) lines.push(`- Attendees: ${people.join(", ")}`);
  if (invitees.length) lines.push(`- Other invitees: ${invitees.join(", ")}`);
  if (n.folder_membership?.length) lines.push(`- Granola folders: ${n.folder_membership.map((f) => f.name).join(", ")}`);
  if (n.attachments?.length) lines.push(`- Attachments: ${n.attachments.length} photo(s) in Granola (not copied)`);
  lines.push(`- Pulled: ${new Date().toISOString()}`, "");
  lines.push("## Summary (Granola)", "", n.summary_markdown || n.summary_text || "_No summary._", "");
  if (n.private_notes_markdown || n.private_notes_text) {
    lines.push("## My private notes", "", n.private_notes_markdown || n.private_notes_text, "");
  }
  lines.push("## Transcript", "");
  if (!transcript?.length) lines.push("_No transcript._");
  for (const t of transcript || []) lines.push(`**${speakerLabel(t.speaker)}** (${parisTime(t.start_time)}): ${t.text}`, "");
  return lines.join("\n").trimEnd() + "\n";
}

mkdirSync(DIR, { recursive: true });
mkdirSync(PERSONAL_DIR, { recursive: true });
const have = new Set(
  [...readdirSync(DIR), ...readdirSync(PERSONAL_DIR)]
    .map((f) => f.match(/^granola-.*-(not_[a-z0-9]{14})\.md$/i)?.[1]?.toLowerCase()).filter(Boolean)
);
const since = new Date(Date.now() - DAYS * 864e5).toISOString().replace(/\.\d+Z$/, "Z");

const list = [];
let cursor = null;
do {
  const q = `?created_after=${since}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
  const { body } = await get(`/notes${q}`);
  list.push(...(body?.notes || []));
  cursor = body?.hasMore ? body.cursor : null;
} while (cursor);

let added = 0;
for (const s of list) {
  if (s.deleted_at || have.has(s.id.toLowerCase())) continue;
  let r = await get(`/notes/${s.id}?include=transcript`);
  if (r.status === 404) { console.log(`skip ${s.id}: no summary yet`); continue; }
  let transcript;
  if (r.status === 413) {
    r = await get(`/notes/${s.id}`);
    transcript = await fullTranscript(s.id);
  } else transcript = r.body.transcript;
  const n = r.body;
  const when = n.calendar_event?.scheduled_start_time || n.created_at;
  const file = join(isPersonal(n) ? PERSONAL_DIR : DIR, `granola-${parisDate(when)}-${slug(n.title)}-${n.id.toLowerCase()}.md`);
  writeFileSync(file, render(n, transcript));
  console.log(`added ${file}`);
  added++;
}
console.log(`${list.length} note(s) in the window, ${added} new`);
