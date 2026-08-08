/**
 * Token contrast check.
 *
 * Axe only sees pairs that happen to appear in a specimen. This checks the
 * pairs the system *declares* — every foreground a primitive puts on every
 * surface it supports — in both themes, without a browser.
 *
 * It exists because contrast is the failure mode that survives review: a
 * muted grey that passes on white quietly fails on a tinted status surface,
 * and a dark palette derived by inverting lightness fails in places its light
 * counterpart passed.
 *
 * Run with `--report` to print the full matrix instead of only failures.
 */
import fs from "node:fs";
import path from "node:path";

const TOKENS = path.join(process.cwd(), "src/styles/tokens.css");

/** WCAG 2.2 minimums. Body text is 4.5:1; UI components and boundaries are 3:1. */
const TEXT = 4.5;
const UI = 3;

/**
 * Declared pairs, written as "this foreground is used on that background".
 * Adding a variant to a primitive means adding its pair here.
 */
const PAIRS = [
  // Body and secondary text across every surface a page can put it on.
  ["fg", "bg", TEXT, "body text on page ground"],
  ["fg", "surface", TEXT, "body text on a card"],
  ["fg", "surface-subtle", TEXT, "body text on a subtle surface"],
  ["fg", "surface-overlay", TEXT, "body text in an overlay"],
  ["muted", "bg", TEXT, "secondary text on page ground"],
  ["muted", "surface", TEXT, "secondary text on a card"],
  ["muted", "surface-subtle", TEXT, "secondary text on a subtle surface"],
  ["muted", "surface-overlay", TEXT, "secondary text in an overlay"],
  ["muted", "accent-surface", TEXT, "secondary text on a selected row"],
  ["muted", "success-surface", TEXT, "secondary text in a success alert"],
  ["muted", "warning-surface", TEXT, "secondary text in a warning alert"],
  ["muted", "danger-surface", TEXT, "secondary text in a danger alert"],
  ["fg", "accent-surface", TEXT, "body text on a selected row"],
  ["fg", "success-surface", TEXT, "body text in a success alert"],
  ["fg", "warning-surface", TEXT, "body text in a warning alert"],
  ["fg", "danger-surface", TEXT, "body text in a danger alert"],

  // Badges: status text on its own tint.
  ["accent", "accent-surface", TEXT, "accent badge"],
  ["success", "success-surface", TEXT, "success badge"],
  ["warning", "warning-surface", TEXT, "warning badge"],
  ["danger", "danger-surface", TEXT, "danger badge"],

  // Solid controls.
  ["action-primary-fg", "action-primary", TEXT, "primary button label"],
  ["action-primary-fg", "action-primary-hover", TEXT, "primary button label, hovered"],
  ["danger-fg", "danger", TEXT, "destructive button label"],
  ["danger-fg", "danger-hover", TEXT, "destructive button label, hovered"],
  ["bg", "fg", TEXT, "tooltip label on inverted ground"],

  // Non-text: borders, focus ring, and the icons that carry status meaning.
  ["border-control", "surface", UI, "control boundary on a card"],
  ["border-control", "bg", UI, "control boundary on page ground"],
  ["border-control", "surface-subtle", UI, "control boundary on a subtle surface"],
  ["border-strong", "surface", UI, "control boundary, emphasized"],
  ["border-strong", "bg", UI, "control boundary on page ground, emphasized"],
  ["accent", "surface", UI, "focus ring against a card"],
  ["accent", "bg", UI, "focus ring against page ground"],
  ["danger", "surface", UI, "error boundary and icon"],
  ["success", "surface", UI, "success icon"],
  ["warning", "surface", UI, "warning icon"],
];

function parseTheme(css, selector) {
  const block = css.match(new RegExp(`${selector}\\s*\\{([\\s\\S]*?)\\n\\}`));
  if (!block) throw new Error(`no ${selector} block in tokens.css`);
  const tokens = {};
  for (const [, name, value] of block[1].matchAll(/--ds-([\w-]+):\s*([^;]+)\s*;/g)) {
    tokens[name] = value.trim();
  }
  return tokens;
}

function resolveTheme(tokens) {
  const resolved = {};

  function resolve(name, stack = []) {
    if (resolved[name]) return resolved[name];
    if (stack.includes(name)) throw new Error(`cyclic token alias: ${[...stack, name].join(" -> ")}`);
    const value = tokens[name];
    if (!value) return undefined;
    const alias = value.match(/^var\(--ds-([\w-]+)\)$/);
    resolved[name] = alias ? resolve(alias[1], [...stack, name]) : value;
    return resolved[name];
  }

  for (const name of Object.keys(tokens)) resolve(name);
  return resolved;
}

/** oklch() → linear sRGB, clamped into gamut. */
function oklchToLinearRgb(value) {
  const [, lRaw, cRaw, hRaw] = value.match(
    /oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/,
  );
  const L = Number(lRaw);
  const C = Number(cRaw);
  const h = (Number(hRaw) * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);

  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((channel) => Math.min(1, Math.max(0, channel)));
}

function luminance(value) {
  const [r, g, b] = oklchToLinearRgb(value);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function hex(value) {
  return `#${oklchToLinearRgb(value)
    .map((channel) => {
      const encoded = channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;
      return Math.round(encoded * 255)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  const [light, dark] = a > b ? [a, b] : [b, a];
  return (light + 0.05) / (dark + 0.05);
}

const css = fs.readFileSync(TOKENS, "utf8");
const lightRaw = parseTheme(css, ":root");
const darkRaw = {
  ...lightRaw,
  ...parseTheme(css, '\\[data-ds-theme="dark"\\],\\s*\\.dark'),
};
const light = resolveTheme(lightRaw);
const dark = resolveTheme(darkRaw);
const report = process.argv.includes("--report");

const failures = [];

for (const [themeName, tokens] of [
  ["light", light],
  ["dark", dark],
]) {
  for (const [fg, bg, minimum, description] of PAIRS) {
    if (!tokens[fg] || !tokens[bg]) {
      failures.push(`${themeName}: unknown token in pair ${fg}/${bg}`);
      continue;
    }
    const ratio = contrast(tokens[fg], tokens[bg]);
    const ok = ratio >= minimum;
    if (!ok) {
      failures.push(
        `${themeName}: ${description} — --ds-${fg} on --ds-${bg} is ${ratio.toFixed(2)}:1, needs ${minimum}:1 (${hex(tokens[fg])} on ${hex(tokens[bg])})`,
      );
    }
    if (report) {
      console.log(
        `${ok ? "ok  " : "FAIL"} ${themeName.padEnd(5)} ${ratio.toFixed(2).padStart(5)}:1 (min ${minimum}) ${description} — --ds-${fg} on --ds-${bg}`,
      );
    }
  }
}

if (failures.length) {
  for (const failure of failures) console.error(failure);
  console.error(`\n${failures.length} contrast failure(s).`);
  process.exit(1);
}

console.log(`Contrast OK — ${PAIRS.length * 2} declared pairs meet WCAG minimums.`);
