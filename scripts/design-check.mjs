/**
 * Mechanical design checks.
 *
 * These are sensors, not taste. Each rule exists because the failure it
 * catches is objective and recurs: a raw color, a hand-rolled control, a
 * stacking value invented at the point of use, an inline style that routes
 * around every token rule at once. Judgment stays in DESIGN.md.
 *
 * Rules are scoped, because a rule that fires on its own token owner teaches
 * agents to route around the check.
 *
 * Recorded exceptions: a line may carry `ds-allow(<rule-id>): <reason>` to
 * suppress exactly that rule on that line. The reason is mandatory and the
 * allow must actually match a firing rule — a reasonless or stale allow is
 * itself a violation, so exceptions stay visible, justified, and pruned.
 *
 * Baseline: with a `design-lint.baseline.json` present, existing debt up to
 * the recorded per-file/per-rule counts is tolerated and reported, new debt
 * fails, and `--write-baseline` ratchets the file down to current reality.
 * No baseline file means no tolerated debt.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const writeBaseline = args.includes("--write-baseline");
const roots = args.filter((arg) => !arg.startsWith("--"));
if (!roots.length) roots.push("src");

/** Level 1 owns raw values; Level 2 owns raw interactive elements. */
const TOKEN_OWNER = "src/styles/tokens.css";
const PRIMITIVE_DIR = "src/components/ui";
const BASELINE_FILE = "design-lint.baseline.json";

const rules = [
  {
    id: "UI002-color",
    pattern: /(?:text|bg|border|ring|fill|stroke)-(?:red|blue|green|yellow|purple|pink|orange|gray|grey|slate|zinc|neutral|stone|amber|lime|emerald|teal|cyan|sky|indigo|violet|fuchsia|rose)-\d{2,3}/,
    message: "palette utility instead of a semantic token",
  },
  {
    id: "UI002-hex",
    pattern: /#[0-9a-fA-F]{3,8}\b/,
    message: "raw color value",
  },
  {
    id: "UI002-color-fn",
    pattern: /\b(?:rgba?|hsla?|oklch)\(/,
    message: "raw color function outside the token owner",
  },
  {
    id: "UI004-radius",
    pattern: /rounded-\[(?!var\()[^\]]+\]/,
    message: "arbitrary radius — add or use a --ds-radius-* token",
  },
  {
    id: "UI004-shadow",
    pattern: /shadow-\[(?!var\()[^\]]+\]/,
    message: "arbitrary shadow — add or use a --ds-shadow-* token",
  },
  {
    id: "UI011-zindex",
    pattern: /\bz-(?:\d+|\[(?!var\()[^\]]+\])/,
    message: "stacking value outside the --ds-z-* scale",
  },
  {
    id: "UI010-font",
    pattern: /\b(?:font|text|leading|tracking)-\[(?!(?:(?:family-name|length|number):)?var\()[^\]]+\]/,
    message: "arbitrary type value outside the type owners",
  },
  {
    id: "UI003-pixel",
    pattern: /\b(?:[wh]|size|p|m|gap|inset|top|right|bottom|left)[trblxy]?-\[\d*\.?\d+px\]/,
    message: "raw pixel dimension — use a spacing, control-size, or measure token",
  },
  {
    id: "UI014-transition-all",
    pattern: /transition-all|transition:\s*all/,
    message: "transition: all — name the properties that animate",
  },
  {
    id: "UI014-raw-duration",
    pattern: /duration-\[(?!var\()[^\]]+\]|\banimation:[^;]*\b\d+ms/,
    message: "motion duration outside the --ds-motion-* tokens",
  },
  {
    // Patterns and specimens assemble; they do not hand-build controls.
    id: "UI005-raw-control",
    pattern: /<(?:button|input|select|textarea|dialog)[\s>]/,
    message: "raw interactive element where an approved primitive exists",
    appliesTo: (file) => !file.startsWith(PRIMITIVE_DIR),
  },
  {
    id: "UI006-icon-source",
    pattern: /from\s+["'](?!lucide-react)(?:@?[\w./-]*(?:icons?|heroicons|feather|font-?awesome)[\w./-]*)["']/,
    message: "icon source other than the approved lucide-react",
  },
  {
    // The style prop routes around every token rule at once. Data-driven
    // values (chart geometry, declared viewport sizes) are the recorded
    // exception, not the default.
    id: "UI001-inline-style",
    pattern: /\bstyle=\{/,
    message: "inline style prop — move the decision into a token, variant, or class; a data-driven value needs a ds-allow with its reason",
    appliesTo: (file) => /\.[jt]sx$/.test(file),
  },
  {
    // UI015: one token vocabulary, one owner. Declaring --ds-* anywhere else
    // (a CSS override, a style-object custom property) forks the source of
    // truth invisibly.
    id: "UI015-token-owner",
    pattern: /(?:^|[^\w(-])--ds-[a-z0-9-]+["']?\s*:(?!:)/,
    message: "--ds-* token declared outside src/styles/tokens.css — the token owner is the only place raw visual decisions live",
  },
];

/**
 * UI016 — imports must follow the layer direction. tokens → lib → primitives
 * → components → patterns → specimens → harness. An upward import (a
 * primitive reaching into patterns, anything reaching into the harness) is
 * architectural drift that no visual check can see.
 *
 * Most specific prefix first; equal layers may import each other.
 */
const LAYERS = [
  ["harness", 6],
  ["src/specimens", 5],
  ["src/patterns", 4],
  ["src/components/ui", 2],
  ["src/components", 3],
  ["src/lib", 1],
  ["src/styles", 0],
];

function layerOf(file) {
  for (const [prefix, level] of LAYERS) {
    if (file === prefix || file.startsWith(`${prefix}/`)) return { prefix, level };
  }
  return null; // aggregators like src/index.ts may import any layer
}

const IMPORT = /(?:from|import)\s+["'](\.[^"']+)["']/;

function importViolation(file, line) {
  const match = line.match(IMPORT);
  if (!match) return null;
  const source = layerOf(file);
  if (!source) return null;
  const target = layerOf(path.posix.normalize(path.posix.join(path.posix.dirname(file), match[1])));
  if (!target || target.level <= source.level) return null;
  return `imports upward across the layer direction — ${source.prefix} may not depend on ${target.prefix}`;
}

const ALLOW = /ds-allow\(([A-Za-z0-9-]+)\)(?::\s*(\S[^*]*?))?\s*(?:\*\/|$)/g;

const violations = []; // { file, ruleId, line, message }
const exceptions = [];

function checkFile(file) {
  if (file === TOKEN_OWNER) return;
  const source = fs.readFileSync(file, "utf8");
  const lines = source.split("\n");

  lines.forEach((line, index) => {
    const fired = new Map();

    for (const rule of rules) {
      if (rule.appliesTo && !rule.appliesTo(file)) continue;
      if (rule.pattern.test(line)) fired.set(rule.id, rule.message);
    }
    const upward = importViolation(file, line);
    if (upward) fired.set("UI016-layer", upward);

    for (const match of line.matchAll(ALLOW)) {
      const [, ruleId, reason] = match;
      if (!reason?.trim()) {
        fired.set(ruleId, "recorded exception without a reason — ds-allow requires one");
        continue;
      }
      if (fired.has(ruleId)) {
        fired.delete(ruleId);
        exceptions.push(`${file}:${index + 1} — ${ruleId}: ${reason.trim()}`);
      } else {
        fired.set(ruleId, `stale exception — ds-allow(${ruleId}) suppresses nothing on this line; remove it`);
      }
    }

    for (const [ruleId, message] of fired) {
      violations.push({ file, ruleId, line: index + 1, message });
    }
  });
}

function walk(target) {
  if (!fs.existsSync(target)) return;
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const file = path.posix.join(target, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(tsx?|jsx?|css)$/.test(entry.name)) checkFile(file);
  }
}

for (const root of roots) walk(root);

// Baseline: tolerate recorded existing debt per (file, rule) count; fail on
// anything above it. `--write-baseline` ratchets the record to reality.
const baseline = fs.existsSync(BASELINE_FILE)
  ? JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8"))
  : {};

const counts = new Map();
for (const violation of violations) {
  const key = `${violation.file}|${violation.ruleId}`;
  counts.set(key, (counts.get(key) ?? 0) + 1);
}

const failures = [];
const baselined = [];
const spent = new Map();
for (const violation of violations) {
  const key = `${violation.file}|${violation.ruleId}`;
  const used = spent.get(key) ?? 0;
  const entry = `${violation.ruleId}: ${violation.file}:${violation.line} — ${violation.message}`;
  if (used < (baseline[key] ?? 0)) {
    spent.set(key, used + 1);
    baselined.push(entry);
  } else {
    failures.push(entry);
  }
}

if (writeBaseline) {
  const next = Object.fromEntries([...counts.entries()].sort());
  if (Object.keys(next).length) {
    fs.writeFileSync(BASELINE_FILE, `${JSON.stringify(next, null, 2)}\n`);
    console.log(`Baseline written: ${counts.size} entr(ies) in ${BASELINE_FILE}`);
  } else if (fs.existsSync(BASELINE_FILE)) {
    fs.unlinkSync(BASELINE_FILE);
    console.log(`Baseline removed — no remaining debt.`);
  }
  process.exit(0);
}

for (const key of Object.keys(baseline)) {
  const remaining = counts.get(key) ?? 0;
  if (remaining < baseline[key]) {
    console.log(
      `ratchet available: ${key} is down to ${remaining} from ${baseline[key]} — run design:check --write-baseline to lock it in`,
    );
  }
}

if (exceptions.length) {
  console.log(`${exceptions.length} recorded exception(s):`);
  for (const exception of exceptions) console.log(`  ${exception}`);
}
if (baselined.length) {
  console.log(`${baselined.length} baselined violation(s) (existing debt — do not add to it):`);
  for (const entry of baselined) console.log(`  ${entry}`);
}

if (failures.length) {
  for (const failure of failures) console.error(failure);
  console.error(`\n${failures.length} design violation(s).`);
  process.exit(1);
}

console.log("Design checks OK");
