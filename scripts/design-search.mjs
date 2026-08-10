/**
 * Registry discovery.
 *
 * D-007 makes registry search mandatory before component creation, so search
 * has to be cheaper than invention: one local command, no server, no index,
 * deterministic output. `design:list` prints the whole vocabulary;
 * `design:search <query>` ranks it.
 *
 * Gaps are first-class results on purpose. An agent searching "combobox" must
 * find the recorded gap — with its warning not to improvise one — before it
 * finds nothing and concludes the vocabulary is missing (D-006, D-012).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(fs.readFileSync(path.join(root, "registry.json"), "utf8"));

const PACKAGE = "@byronwade/design";

/** Public entry point for a registered source path, or null for internal files. */
function importPath(sourcePath) {
  if (sourcePath.startsWith("src/components/ui/")) return `${PACKAGE}/components/ui`;
  if (sourcePath.startsWith("src/components/")) return `${PACKAGE}/components`;
  if (sourcePath.startsWith("src/patterns/")) return `${PACKAGE}/patterns`;
  return null;
}

function entries() {
  const all = [];
  for (const [name, entry] of Object.entries(registry.components ?? {})) {
    all.push({ kind: entry.level ?? "component", name, ...entry });
  }
  for (const [name, entry] of Object.entries(registry.patterns ?? {})) {
    all.push({ kind: "pattern", name, ...entry });
  }
  for (const [name, entry] of Object.entries(registry.specimens ?? {})) {
    all.push({
      kind: "specimen",
      name,
      purpose: `Canonical ${entry.profile} screen for the ${entry.pattern} pattern`,
      ...entry,
    });
  }
  return all;
}

function words(text) {
  return String(text ?? "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/**
 * Deterministic relevance: exact and prefix name hits dominate, then purpose
 * and variant hits. No fuzzy matching — an agent must be able to predict what
 * a query returns.
 */
function score(entry, terms) {
  const name = entry.name.toLowerCase();
  const purpose = words(entry.purpose);
  const variants = (entry.variants ?? []).map((variant) => variant.toLowerCase());
  let total = 0;
  for (const term of terms) {
    if (name === term) total += 100;
    else if (name.startsWith(term) || name.includes(term)) total += 40;
    if (purpose.some((word) => word === term)) total += 20;
    else if (purpose.some((word) => word.startsWith(term))) total += 10;
    if (variants.some((variant) => variant.includes(term))) total += 15;
  }
  return total;
}

function describe(entry) {
  const lines = [`${entry.name} (${entry.kind}) — ${entry.purpose}`];
  const target = importPath(entry.path);
  lines.push(target ? `  import: ${target}   source: ${entry.path}` : `  source: ${entry.path} (internal — open in the harness, not importable)`);
  if (entry.variants?.length) lines.push(`  variants: ${entry.variants.join(", ")}`);
  if (entry.states?.length) lines.push(`  states: ${entry.states.join(", ")}   viewports: ${entry.viewports.join(", ")}`);
  return lines.join("\n");
}

const args = process.argv.slice(2);
const terms = args.flatMap(words);

if (terms.length === 0) {
  // design:list — the complete vocabulary, grouped, with recorded gaps.
  const groups = new Map();
  for (const entry of entries()) {
    if (!groups.has(entry.kind)) groups.set(entry.kind, []);
    groups.get(entry.kind).push(entry);
  }
  for (const [kind, group] of groups) {
    console.log(`## ${kind}`);
    for (const entry of group) console.log(describe(entry));
    console.log("");
  }
  console.log("## recorded gaps (needing one is design-system work, not feature work)");
  for (const gap of registry.gaps ?? []) console.log(`- ${gap}`);
  process.exit(0);
}

const ranked = entries()
  .map((entry) => ({ entry, relevance: score(entry, terms) }))
  .filter((match) => match.relevance > 0)
  .sort((a, b) => b.relevance - a.relevance || a.entry.name.localeCompare(b.entry.name));

const gapHits = (registry.gaps ?? []).filter((gap) =>
  terms.some((term) => gap.toLowerCase().includes(term)),
);

for (const match of ranked.slice(0, 10)) {
  console.log(describe(match.entry));
  console.log("");
}

if (gapHits.length) {
  console.log("## matching recorded gaps");
  for (const gap of gapHits) console.log(`- ${gap}`);
  console.log("A gap is not an invitation: filling one is explicit design-system work (D-006, D-012).");
}

if (!ranked.length && !gapHits.length) {
  console.log(`No registry match for "${terms.join(" ")}".`);
  console.log("Before creating anything: re-search by behavior (what the user does), not by the name you have in mind.");
  console.log("If the vocabulary is genuinely missing, record the gap in registry.json — creation requires a registry entry (UI007) and design-system review (D-006).");
}
