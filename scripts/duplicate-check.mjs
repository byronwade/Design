/**
 * UI008 — duplicate or near-duplicate component candidate.
 *
 * The failure this catches: an agent recreates an existing concept under a new
 * name because searching looked more expensive than writing. The sensor
 * compares every pair of shared components and patterns across four cheap,
 * deterministic signals — exported names, PascalCase name words, prop
 * signatures, and rendered JSX vocabulary — and reports pairs that look like
 * one concept twice.
 *
 * It deliberately prefers false negatives. Only an exact re-export of an
 * existing component name from a second file fails the build; everything else
 * is a review diagnostic, because "these two are similar" is evidence, not a
 * verdict, and a sensor that deletes or blocks on similarity teaches agents to
 * dodge it by renaming.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(fs.readFileSync(path.join(root, "registry.json"), "utf8"));

/** Shared vocabulary only. Specimens are screens and repeat structure by design. */
const SCAN_DIRS = ["src/components", "src/patterns"];

/**
 * Reviewed pairs that share structure but own different contracts. Each entry
 * needs the reason recorded here, because an unexplained allowlist row is how
 * a real duplicate hides.
 */
const REVIEWED_PAIRS = new Set([
  // ResourceRow owns dense identity+actions rows; SelectableRow owns the
  // selection checkbox contract. ResourceRow composes SelectableRow.
  "ResourceRow|SelectableRow",
]);

function collect(dir) {
  const absolute = path.join(root, dir);
  if (!fs.existsSync(absolute)) return [];
  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) return collect(relative);
    return /\.tsx$/.test(entry.name) ? [relative] : [];
  });
}

/** PascalCase → lowercase words, so CustomerPicker and CustomerCombobox overlap. */
function nameWords(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const item of a) if (b.has(item)) shared += 1;
  return shared / (a.size + b.size - shared);
}

function analyze(file) {
  const source = fs.readFileSync(path.join(root, file), "utf8");

  const exported = new Set();
  for (const match of source.matchAll(
    /export\s+(?:const|function)\s+([A-Z][A-Za-z0-9]*)/g,
  )) {
    exported.add(match[1]);
  }

  // Prop names from `interface XProps` / `type XProps =` blocks. A brace-depth
  // parse is enough: we want the top-level keys, not the types.
  const props = new Set();
  for (const match of source.matchAll(
    /(?:interface|type)\s+[A-Z][A-Za-z0-9]*Props[^{]*\{([\s\S]*?)\n\}/g,
  )) {
    for (const line of match[1].split("\n")) {
      const prop = line.match(/^\s{2}(?:readonly\s+)?([a-zA-Z][a-zA-Z0-9]*)\??:/);
      if (prop) props.add(prop[1]);
    }
  }

  // Rendered vocabulary: which elements and components this file composes.
  const jsx = new Set();
  for (const match of source.matchAll(/<([A-Za-z][A-Za-z0-9.]*)[\s/>]/g)) {
    jsx.add(match[1]);
  }

  return { file, exported, props, jsx };
}

const files = SCAN_DIRS.flatMap(collect).map(analyze);
const failures = [];
const reviews = [];

// Hard rule: one component name, one owning file.
const owners = new Map();
for (const { file, exported } of files) {
  for (const name of exported) {
    if (owners.has(name)) {
      failures.push(
        `UI008 ${name} is exported by both ${owners.get(name)} and ${file} — one concept has two owners. Keep the canonical file and migrate the other's callers.`,
      );
    } else {
      owners.set(name, file);
    }
  }
}

// Soft rule: pairwise similarity across name, props, JSX, and registry purpose.
const purposeByPath = new Map();
for (const group of ["components", "patterns"]) {
  for (const entry of Object.values(registry[group] ?? {})) {
    purposeByPath.set(entry.path, new Set(entry.purpose.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3)));
  }
}

for (let a = 0; a < files.length; a += 1) {
  for (let b = a + 1; b < files.length; b += 1) {
    const left = files[a];
    const right = files[b];
    if (!left.exported.size || !right.exported.size) continue;

    const leftName = [...left.exported][0];
    const rightName = [...right.exported][0];
    const pairKey = [leftName, rightName].sort().join("|");
    if (REVIEWED_PAIRS.has(pairKey)) continue;

    const name = jaccard(new Set(nameWords(leftName)), new Set(nameWords(rightName)));
    const props = jaccard(left.props, right.props);
    const jsx = jaccard(left.jsx, right.jsx);
    const purpose = jaccard(
      purposeByPath.get(left.file) ?? new Set(),
      purposeByPath.get(right.file) ?? new Set(),
    );

    // Weighted toward intent (name, purpose) over incidental structure (jsx).
    // 0.32 sits well above the densest legitimate pair in this repository
    // (DetailPage/ListPage at 0.25, which share pattern plumbing on purpose).
    const similarity = name * 0.35 + purpose * 0.25 + props * 0.25 + jsx * 0.15;

    if (similarity >= 0.32) {
      reviews.push(
        `UI008 review candidate: ${leftName} (${left.file}) and ${rightName} (${right.file}) — similarity ${similarity.toFixed(2)} ` +
          `(name ${name.toFixed(2)}, purpose ${purpose.toFixed(2)}, props ${props.toFixed(2)}, jsx ${jsx.toFixed(2)}). ` +
          `Review whether one should compose the other; if both are legitimate, record the pair and its reason in REVIEWED_PAIRS.`,
      );
      continue;
    }

    // Renaming-wrapper smell: one component's name words contain the other's
    // AND the wider-named file renders the narrower component. That is the
    // exact shape of "CustomerSearchField wraps SearchField because importing
    // it looked harder than wrapping it" (COMPONENT_POLICY: a wrapper with no
    // invariant is not justified).
    const leftWords = new Set(nameWords(leftName));
    const rightWords = new Set(nameWords(rightName));
    const contains = (outerWords, innerWords) =>
      innerWords.size > 0 && [...innerWords].every((word) => outerWords.has(word));
    const wrapper =
      (contains(leftWords, rightWords) && left.jsx.has(rightName)) ||
      (contains(rightWords, leftWords) && right.jsx.has(leftName));

    if (wrapper) {
      reviews.push(
        `UI008 wrapper candidate: ${leftName} (${left.file}) and ${rightName} (${right.file}) — one name contains the other and the wider component renders the narrower one. ` +
          `If the wrapper adds no invariant beyond renaming or restyling, its callers should use the canonical component (or a new variant on it) instead.`,
      );
    }
  }
}

for (const review of reviews) console.warn(review);

if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}

console.log(
  reviews.length
    ? `Duplicate check: no duplicate owners; ${reviews.length} pair(s) need review.`
    : "Duplicate check OK",
);
