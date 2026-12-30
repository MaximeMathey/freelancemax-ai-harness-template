// Deal stages, shared by cockpit-views.mjs and lint.mjs. Keep in step with cockpit/config.md.
// [stage, label, counts in the open pipeline]
export const STAGES = [
  ["lead", "Lead", true],
  ["nurturing", "Nurturing", true],
  ["talking", "Talking", true],
  ["proposal", "Proposal", true],
  ["mission", "Mission in progress", false],
  ["done", "Done", false],
  ["lost", "Lost", false],
];
export const CLOSED = new Set(["done", "lost"]);
export const HOT = ["talking", "proposal"];
