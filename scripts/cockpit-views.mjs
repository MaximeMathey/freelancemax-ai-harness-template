#!/usr/bin/env node
/**
 * Regenerates the cockpit's views: cockpit/pipeline.md, cockpit/next-steps.md, and the visual cockpit
 * scratch/cockpit.html (not committed: the `dashboard` skill publishes it as a private Claude artifact).
 * Zero dependencies: Node 18+.
 *
 * Usage: node scripts/cockpit-views.mjs [YYYY-MM-DD]   (default: today in TZ_NAME, Europe/Paris by default)
 *
 * Built from the deal files' frontmatter (cockpit/deals/*.md, cockpit/deals/_closed/*.md)
 * and the open tasks in cockpit/tasks.md, ranked with the rules in cockpit/config.md:
 *   P1: overdue or due within 2 days, or a deal in talking / proposal with no touch for 7+ days
 *   P2: due by Sunday, or an open deal with no touch for 14+ days
 *   P3: everything else
 * Stages live in scripts/stages.mjs: keep them in step with cockpit/config.md.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STAGES, CLOSED, HOT } from "./stages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = path.join(ROOT, "cockpit");
const TZ = process.env.TZ_NAME || "Europe/Paris";
const today = process.argv[2] ?? new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`bad date: ${today}`);

const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n"); // Windows line endings
const LABEL = Object.fromEntries(STAGES.map(([s, l]) => [s, l]));

const day = (s) => (s && /^\d{4}-\d{2}-\d{2}/.test(s) ? Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) : null);
const T = day(today);
const daysFrom = (a, b) => Math.round((b - a) / 86400000);
const weekEnd = T + (6 - ((new Date(T).getUTCDay() + 6) % 7)) * 86400000;
const isNone = (v) => v == null || v === "" || v === "TBD";
const num = (v) => (isNone(v) || isNaN(Number(v)) ? null : Number(v));
const eur = (x) => (x == null ? "TBD" : Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " €");
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function frontmatter(file) {
  const m = read(file).match(/^---\n([\s\S]*?)\n---\n/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0 && !line.startsWith(" ")) out[line.slice(0, i).trim()] = line.slice(i + 1).replace(/\s{2,}#.*$/, "").trim();
  }
  return out;
}

const listMd = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).sort() : []);
const deals = [];
for (const [dir, closed] of [[path.join(C, "deals"), false], [path.join(C, "deals", "_closed"), true]]) {
  for (const f of listMd(dir)) deals.push({ ...frontmatter(path.join(dir, f)), slug: f.slice(0, -3), closedFile: closed });
}
const open = deals.filter((d) => !d.closedFile && !CLOSED.has(d.stage));

// Tasks: "- [ ] action | due: YYYY-MM-DD | context: ..." under "### Group", inside "## Open".
const tasksTxt = read(path.join(C, "tasks.md"));
const openPart = (tasksTxt.split(/\n## Open\n/)[1] ?? "").split(/\n## /)[0];
const tasks = [];
let group = "Tasks";
for (const line of openPart.split("\n")) {
  if (line.startsWith("### ")) group = line.slice(4).trim();
  else if (line.startsWith("- [ ] ")) {
    const parts = line.slice(6).split(" | ");
    const due = parts.find((p) => p.startsWith("due: "))?.slice(5).trim() ?? null;
    tasks.push({ group, text: parts[0].trim(), due });
  }
}

function prio(due, deal) {
  const dd = day(due);
  if (dd != null && daysFrom(T, dd) <= 2) return 1;
  const lt = deal ? day(deal.last_touch) : null;
  if (deal && HOT.includes(deal.stage) && lt != null && daysFrom(lt, T) >= 7) return 1;
  if (dd != null && dd <= weekEnd) return 2;
  if (deal && lt != null && daysFrom(lt, T) >= 14) return 2;
  return 3;
}

const items = [];
tasks.forEach((t, i) => items.push({ p: prio(t.due), due: t.due ?? "9999", kind: 0, key: String(i).padStart(5, "0"), who: t.group, text: t.text,
  line: `- **${t.group}**: ${t.text} (${t.due ?? "no date"})` }));
for (const d of open) {
  if (isNone(d.next_step)) continue;
  const due = isNone(d.next_step_due) ? null : d.next_step_due;
  items.push({ p: prio(due, d), due: due ?? "9999", kind: 1, key: d.slug, who: d.company ?? d.slug, text: d.next_step,
    line: `- **${d.company ?? d.slug}**: ${d.next_step} (${due ?? "no date"}, ${(LABEL[d.stage] ?? d.stage).toLowerCase()})` });
}
items.sort((a, b) => a.p - b.p || cmp(a.due, b.due) || a.kind - b.kind || cmp(a.key, b.key));

const head = (title, note) => ["---", `title: ${title}`, "status: current", `updated: ${today}`, "---", "", note, ""];
const ns = head("Next steps", "> Generated view, do not edit by hand: `node scripts/cockpit-views.mjs`. Built from each deal's `next_step` and the open tasks, ranked with `config.md`.");
for (const [p, h] of [[1, "## P1, do now"], [2, "## P2, this week"], [3, "## P3, later"]]) {
  const rows = items.filter((x) => x.p === p).map((x) => x.line);
  ns.push(h, "", ...(rows.length ? rows : ["_Nothing._"]), "");
}
fs.writeFileSync(path.join(C, "next-steps.md"), ns.join("\n").replace(/\n+$/, "") + "\n");

const pl = head("Pipeline", "> Generated view, do not edit by hand: `node scripts/cockpit-views.mjs`. Built from `deals/*.md` and `deals/_closed/*.md`.");
pl.push("## Summary", "", "| Stage | Deals | Value | Weighted |", "|---|---|---|---|");
let n = 0, v = 0, w = 0;
for (const [s, lab, inPipe] of STAGES) {
  const g = deals.filter((d) => d.stage === s);
  const val = g.reduce((a, d) => a + (num(d.value_eur) ?? 0), 0);
  if (inPipe) {
    const wt = g.reduce((a, d) => a + (num(d.value_eur) ?? 0) * (num(d.probability) ?? 0), 0);
    n += g.length; v += val; w += wt;
    pl.push(`| ${lab} | ${g.length} | ${eur(val)} | ${eur(wt)} |`);
  } else pl.push(`| ${lab} | ${g.length} | ${eur(val)} | |`);
}
pl.push(`| **Open pipeline** | **${n}** | **${eur(v)}** | **${eur(w)}** |`, "");

const order = STAGES.map(([s]) => s).filter((s) => !CLOSED.has(s)).reverse();
const rank = Object.fromEntries(order.map((s, i) => [s, i]));
const rows = open.filter((d) => d.stage in rank).sort((a, b) => rank[a.stage] - rank[b.stage]
  || cmp(isNone(a.next_step_due) ? "9999" : a.next_step_due, isNone(b.next_step_due) ? "9999" : b.next_step_due) || cmp(a.slug, b.slug));
pl.push("## Open deals", "", "| Company | Stage | Value | Next step | Due | Last touch |", "|---|---|---|---|---|---|");
for (const d of rows) {
  const f = (k) => (isNone(d[k]) ? "TBD" : d[k]);
  pl.push(`| [${d.company ?? d.slug}](deals/${d.slug}.md) | ${LABEL[d.stage].toLowerCase()} | ${eur(num(d.value_eur))} | ${f("next_step")} | ${f("next_step_due")} | ${f("last_touch")} |`);
}
if (!rows.length) pl.push("| _No open deal yet_ | | | | | |");

const name = (d) => d.company ?? d.slug;
const overdue = open.filter((d) => day(d.next_step_due) != null && day(d.next_step_due) < T).map(name);
const noStep = open.filter((d) => isNone(d.next_step) || isNone(d.next_step_due)).map(name);
const tbd = open.filter((d) => HOT.includes(d.stage) && isNone(d.value_eur)).map(name);
const stale = open.filter((d) => {
  const lt = day(d.last_touch), nd = day(d.next_step_due);
  return lt != null && daysFrom(lt, T) >= 21 && (nd == null || nd < T);
}).map(name);
const unknown = open.filter((d) => !(d.stage in rank)).map((d) => `${name(d)} (${d.stage})`);
pl.push("", "## Hygiene", "",
  `- Next step overdue: ${overdue.join(", ") || "none"}`,
  `- No next step or no date: ${noStep.join(", ") || "none"}`,
  `- Value TBD in talking / proposal: ${tbd.join(", ") || "none"}`,
  `- No touch for 21+ days and nothing planned: ${stale.join(", ") || "none"}`);
if (unknown.length) pl.push(`- Unknown stage (fix it, see config.md): ${unknown.join(", ")}`);
fs.writeFileSync(path.join(C, "pipeline.md"), pl.join("\n") + "\n");

// The visual cockpit: scripts/cockpit-page.html with the data put in.
const FR = { lead: "Lead", nurturing: "Nurturing", talking: "En discussion", proposal: "Proposition", mission: "Mission", done: "Mission finie", lost: "Perdu" };
const ODDS = { lead: 0.05, nurturing: 0.1, talking: 0.3, proposal: 0.6 }; // default probabilities of config.md, for a deal without one
const str = (v) => (isNone(v) ? null : v);
const history = (d) => (read(path.join(C, "deals", d.closedFile ? "_closed" : "", `${d.slug}.md`)).split(/\n## History[^\n]*\n/)[1] ?? "").split(/\n## /)[0].split("\n")
  .map((l) => l.match(/^- (\d{4}-\d{2}-\d{2})\s*[:—-]\s*(.+)$/)).filter(Boolean).map((m) => ({ date: m[1], text: m[2].trim() })).reverse();
const stateFile = path.join(C, "state.md");
const toConfirm = fs.existsSync(stateFile) ? (read(stateFile).split(/\n## To confirm\n/)[1] ?? "").split(/\n## /)[0] : "";
const confirm = toConfirm.replace(/\n[ \t]+(?=\S)/g, " ").split("\n").filter((l) => /^[-*] /.test(l)).map((l) => {
  const f = l.slice(2).replace(/^\[[ x]\]\s*/, "").replace(/\*\*/g, "").split(/\s*\|\s*/).map((x) => x.trim()).filter(Boolean);
  const source = f.length > 1 && /^source\s*:/i.test(f.at(-1)) ? f.pop().replace(/^source\s*:\s*/i, "") : "";
  if (f.length > 1 && /^\d{4}-\d{2}-\d{2}$/.test(f[0])) f.shift();
  return { who: f.length > 1 ? f.shift() : "", text: f.join(", "), source };
}).filter((c) => c.text);
const finished = deals.filter((d) => d.stage === "done").sort((a, b) => cmp(b.closed ?? "", a.closed ?? ""));
const data = {
  date: today, time: new Intl.DateTimeFormat("fr-FR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(new Date()),
  confirm,
  stages: STAGES.map(([id, label, inPipe]) => ({ id, label: FR[id] ?? label, open: inPipe, closed: CLOSED.has(id), hidden: id === "lost" })),
  items: items.map(({ p, due, who, text }) => ({ p, due: day(due) == null ? null : due, who, text })),
  deals: [...open, ...finished].map((d) => ({ slug: d.slug, company: name(d), stage: d.stage, value: num(d.value_eur), p: num(d.probability) ?? ODDS[d.stage] ?? 0, closed: d.closedFile && day(d.closed) != null ? d.closed : null, contact: str(d.contact), what: str(d.what), when: str(d.when),
    next: str(d.next_step), due: day(d.next_step_due) == null ? null : d.next_step_due, last: day(d.last_touch) == null ? null : d.last_touch, history: history(d) })),
  watch: [["Prochaine action en retard", overdue], ["Pas de prochaine action ou pas de date", noStep], ["Montant à chiffrer", tbd], ["Sans contact depuis 21 jours", stale], ["Étape inconnue", unknown]].filter(([, l]) => l.length),
};
fs.mkdirSync(path.join(ROOT, "scratch"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "scratch", "cockpit.html"),
  read(path.join(ROOT, "scripts", "cockpit-page.html")).replace("__DATA__", () => JSON.stringify(data).replace(/</g, "\\u003c")));

console.log(`cockpit-views: ${items.length} next steps, ${open.length} open deals (${today})`);
