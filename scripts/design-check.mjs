/**
 * Mechanical design checks.
 *
 * These are sensors, not taste. Each rule exists because the failure it
 * catches is objective and recurs: a raw color, a hand-rolled control, a
 * stacking value invented at the point of use. Judgment stays in DESIGN.md.
 *
 * Rules are scoped, because a rule that fires on its own token owner teaches
 * agents to route around the check.
 */
import fs from "node:fs";
import path from "node:path";

const roots = process.argv.slice(2).length ? process.argv.slice(2) : ["src"];

/** Level 1 owns raw values; Level 2 owns raw interactive elements. */
const TOKEN_OWNER = "src/styles/tokens.css";
const PRIMITIVE_DIR = "src/components/ui";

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
];

const failures = [];

function checkFile(file) {
  if (file === TOKEN_OWNER) return;
  const source = fs.readFileSync(file, "utf8");
  const lines = source.split("\n");

  for (const rule of rules) {
    if (rule.appliesTo && !rule.appliesTo(file)) continue;
    lines.forEach((line, index) => {
      if (rule.pattern.test(line)) {
        failures.push(`${rule.id}: ${file}:${index + 1} — ${rule.message}`);
      }
    });
  }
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

if (failures.length) {
  for (const failure of failures) console.error(failure);
  console.error(`\n${failures.length} design violation(s).`);
  process.exit(1);
}

console.log("Design checks OK");
