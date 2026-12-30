#!/usr/bin/env node
/**
 * Light linter for the harness. Zero dependencies: Node 18+.
 *
 * Usage: node scripts/lint.mjs            check the repo
 *        node scripts/lint.mjs --staged   same, and block edits or deletions in sources/ (pre-commit hook)
 *
 * Checks: top-level folders, frontmatter of cockpit pages, deal fields and stages,
 * closed deals in deals/_closed/, task lines, and that sources/ is append-only.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { STAGES, CLOSED } from "./stages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const err = (file, msg) => errors.push(`${path.relative(ROOT, file) || file}: ${msg}`);
const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n"); // Windows line endings
const ISO = /^\d{4}-\d{2}-\d{2}$/;

// 1. Top-level layout
const ALLOWED = new Set(["me", "cockpit", "sources", "scripts", ".claude", ".github", ".githooks", ".git",
  "AGENTS.md", "CLAUDE.md", "README.md", "LICENSE", ".gitignore", ".gitattributes", "node_modules", "scratch"]);
for (const f of fs.readdirSync(ROOT)) if (!ALLOWED.has(f)) err(f, "unexpected top-level entry (AGENTS.md §1: the root is fixed)");

// 2. Frontmatter
function frontmatter(file) {
  const m = read(file).match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0 && !line.startsWith(" ")) out[line.slice(0, i).trim()] = line.slice(i + 1).replace(/\s+#.*$/, "").trim();
  }
  return out;
}
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : []);

for (const file of [...walk(path.join(ROOT, "cockpit")), ...walk(path.join(ROOT, "me"))]) {
  if (file.includes(`${path.sep}drafts${path.sep}`)) continue;
  const fm = frontmatter(file);
  if (!fm) { err(file, "missing frontmatter (title, status, updated)"); continue; }
  for (const k of ["title", "status", "updated"]) if (!fm[k]) err(file, `frontmatter: missing ${k}`);
  if (fm.updated && !ISO.test(fm.updated)) err(file, `updated: not a YYYY-MM-DD date (${fm.updated})`);
}

// 3. Deals
const STAGE_SET = new Set(STAGES.map(([s]) => s));
const REQUIRED = ["company", "contact", "stage", "value_eur", "next_step", "next_step_due", "last_touch", "created"];
const dealsDir = path.join(ROOT, "cockpit", "deals");
for (const [dir, closedDir] of [[dealsDir, false], [path.join(dealsDir, "_closed"), true]]) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md") && !x.startsWith("_"))) {
    const file = path.join(dir, f);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(f)) err(file, "file name must be lowercase-kebab-case");
    const fm = frontmatter(file);
    if (!fm) continue;
    for (const k of REQUIRED) if (!(k in fm) || fm[k] === "") err(file, `missing ${k} (use TBD when unknown)`);
    if (fm.stage && !STAGE_SET.has(fm.stage)) err(file, `unknown stage "${fm.stage}" (see cockpit/config.md)`);
    for (const k of ["next_step_due", "last_touch", "created", "closed"])
      if (fm[k] && fm[k] !== "TBD" && !ISO.test(fm[k])) err(file, `${k}: not a YYYY-MM-DD date (${fm[k]})`);
    if (fm.value_eur && fm.value_eur !== "TBD" && isNaN(Number(fm.value_eur))) err(file, "value_eur: whole euros or TBD");
    const isClosed = CLOSED.has(fm.stage);
    if (isClosed && !closedDir) err(file, `stage ${fm.stage}: set closed + close_reason and move the file to cockpit/deals/_closed/`);
    if (!isClosed && closedDir && fm.stage) err(file, `open stage ${fm.stage} in _closed/: move it back to cockpit/deals/`);
    if (isClosed && (!fm.closed || !fm.close_reason)) err(file, "closed deal: needs closed and close_reason");
    if (!/^## History/m.test(read(file))) err(file, "missing ## History section");
  }
}

// 4. Tasks
const tasksFile = path.join(ROOT, "cockpit", "tasks.md");
if (fs.existsSync(tasksFile)) {
  read(tasksFile).split("\n").forEach((line, i) => {
    if (!/^- \[[ x]\] /.test(line)) return;
    const due = line.match(/\| due: ([^|]+)/);
    if (due && !ISO.test(due[1].trim())) err(tasksFile, `line ${i + 1}: due is not a YYYY-MM-DD date`);
    if (line.startsWith("- [x] ") && !/\| done: \d{4}-\d{2}-\d{2}/.test(line)) err(tasksFile, `line ${i + 1}: ticked task needs "| done: YYYY-MM-DD"`);
  });
}

// 5. sources/ is append-only
if (process.argv.includes("--staged")) {
  try {
    const out = execSync("git diff --cached --name-status", { cwd: ROOT, encoding: "utf8" });
    for (const line of out.split("\n").filter(Boolean)) {
      const [status, ...files] = line.split("\t");
      if (/^[MDR]/.test(status) && files[0].startsWith("sources/") && !files[0].endsWith(".keep"))
        err(files[0], "sources/ is append-only: never edit, rename or delete a source (AGENTS.md §1)");
    }
  } catch { /* not a git repo yet */ }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  console.error(`\n${errors.length} error(s).`);
  process.exit(1);
}
console.log("lint: ok");
