/**
 * Token owner validation and machine-readable export.
 *
 * tokens.css is the single owner of raw visual values, which makes its
 * internal structure a contract worth sensing. The failure classes here all
 * survive visual review:
 *
 * - a token declared twice in one block silently loses its first value;
 * - a token invented outside the named groups starts a parallel vocabulary;
 * - a dark-only token has no light value and renders as `unset` in light;
 * - a raw color added to :root and forgotten in the dark block ships a light
 *   value into dark mode, where it is usually illegible.
 *
 * `--json` prints the same parse as DTCG-style JSON (per-theme $value), so
 * agents and external tools can read the token vocabulary without scraping
 * CSS. The CSS stays the source of truth; the JSON is a projection of it.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TOKENS = path.join(root, "src/styles/tokens.css");
const source = fs.readFileSync(TOKENS, "utf8");

/**
 * The authorized token groups. A new group is a deliberate vocabulary
 * expansion: add it here in the same change that introduces it, with the
 * token, so the sensor keeps meaning something.
 */
const GROUPS = [
  "font", "type", "weight",
  "bg", "fg", "surface", "muted", "quiet", "border",
  "accent", "action", "danger", "success", "warning",
  "ring", "selected", "scrim",
  "radius", "space", "control", "row", "icon",
  "sidebar", "topbar", "viewbar", "inspector", "measure",
  "shadow", "z", "motion", "ease",
];

/**
 * Light-theme colors that intentionally hold in dark mode. Every entry needs
 * its reason, because this list is where "forgot the dark value" would hide.
 */
const THEME_INVARIANT_COLORS = new Set([
  // Currently empty: every raw light color has a dark counterpart.
]);

/** Blocks whose declarations are full theme overlays vs. targeted overrides. */
const BLOCKS = [
  { selector: ":root", key: "light", overlay: false },
  { selector: '[data-ds-theme="dark"]', key: "dark", overlay: true },
  { selector: '[data-ds-contrast="high"]', key: "high-contrast", overlay: true },
  { selector: '[data-ds-density="compact"]', key: "compact", overlay: true },
];

function parseBlock(selector) {
  const start = source.indexOf(selector);
  if (start === -1) return null;
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  const declarations = new Map();
  const duplicates = [];
  for (const line of source.slice(open + 1, close).split("\n")) {
    const match = line.match(/^\s*(--ds-[a-z0-9-]+)\s*:\s*([^;]+);/);
    if (!match) continue;
    const [, name, value] = match;
    if (declarations.has(name)) duplicates.push(name);
    declarations.set(name, value.trim());
  }
  return { declarations, duplicates };
}

const failures = [];
const themes = new Map();

for (const block of BLOCKS) {
  const parsed = parseBlock(block.selector);
  if (!parsed) {
    failures.push(`${block.selector}: block not found in tokens.css`);
    continue;
  }
  themes.set(block.key, parsed.declarations);
  for (const name of parsed.duplicates) {
    failures.push(`${block.selector}: ${name} declared more than once — the first value is silently dead`);
  }
}

const light = themes.get("light") ?? new Map();

// Naming: every token belongs to an authorized group.
for (const [key, declarations] of themes) {
  for (const name of declarations.keys()) {
    const group = name.replace(/^--ds-/, "").split("-")[0];
    if (!GROUPS.includes(group)) {
      failures.push(`${key}: ${name} is outside the authorized groups (${group}) — extend GROUPS deliberately or rename the token`);
    }
  }
}

// Overlay blocks may only override tokens the light theme defines.
for (const block of BLOCKS.filter((candidate) => candidate.overlay)) {
  for (const name of themes.get(block.key)?.keys() ?? []) {
    if (!light.has(name)) {
      failures.push(`${block.selector}: ${name} has no light-theme definition — it resolves to nothing outside this block`);
    }
  }
}

// Dark parity: every raw light color must be either re-declared in dark or
// recorded as intentionally theme-invariant.
const dark = themes.get("dark") ?? new Map();
const isRawColor = (value) => /(?:oklch|rgba?|hsla?)\(|#[0-9a-fA-F]{3,8}\b/.test(value);
for (const [name, value] of light) {
  if (!isRawColor(value)) continue;
  if (dark.has(name) || THEME_INVARIANT_COLORS.has(name)) continue;
  failures.push(
    `dark theme: ${name} keeps its light value (${value}) — re-declare it in the dark block, or record it in THEME_INVARIANT_COLORS with the reason`,
  );
}
for (const name of THEME_INVARIANT_COLORS) {
  if (dark.has(name)) {
    failures.push(`THEME_INVARIANT_COLORS lists ${name}, but the dark block declares it — remove the stale entry`);
  }
  if (!light.has(name)) {
    failures.push(`THEME_INVARIANT_COLORS lists ${name}, which no longer exists`);
  }
}

// Aliases must point at declared tokens.
for (const [key, declarations] of themes) {
  for (const [name, value] of declarations) {
    for (const match of value.matchAll(/var\((--ds-[a-z0-9-]+)/g)) {
      if (!light.has(match[1])) {
        failures.push(`${key}: ${name} references undeclared ${match[1]}`);
      }
    }
  }
}

if (process.argv.includes("--json")) {
  const inferType = (name, value) => {
    if (isRawColor(value) || (value.startsWith("var(") && isRawColor(light.get(value.slice(4, -1)) ?? ""))) return "color";
    if (/^-?\d*\.?\d+(?:rem|px|ch|em)$/.test(value)) return "dimension";
    if (/^\d+m?s$/.test(value)) return "duration";
    if (value.startsWith("cubic-bezier")) return "cubicBezier";
    if (name.startsWith("--ds-font-")) return "fontFamily";
    if (name.startsWith("--ds-weight-")) return "fontWeight";
    if (name.startsWith("--ds-shadow-")) return "shadow";
    if (/^\d+$/.test(value)) return "number";
    return "unknown";
  };
  const tokens = {};
  for (const [name, value] of light) {
    const overrides = {};
    for (const block of BLOCKS.filter((candidate) => candidate.overlay)) {
      const override = themes.get(block.key)?.get(name);
      if (override !== undefined) overrides[block.key] = override;
    }
    tokens[name] = {
      $type: inferType(name, value),
      $value: value,
      ...(Object.keys(overrides).length ? { $extensions: { "design.themes": overrides } } : {}),
    };
  }
  console.log(JSON.stringify({ $description: "Projection of src/styles/tokens.css — the CSS is the source of truth", tokens }, null, 2));
}

if (failures.length) {
  for (const failure of failures) console.error(failure);
  console.error(`\n${failures.length} token violation(s).`);
  process.exit(1);
}

if (!process.argv.includes("--json")) {
  console.log(`Token owner OK — ${light.size} tokens, ${dark.size} dark overrides`);
}
