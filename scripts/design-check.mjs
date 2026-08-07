import fs from "node:fs";
import path from "node:path";

const roots = process.argv.slice(2).length ? process.argv.slice(2) : ["src"];
const tokenOwner = path.normalize("src/styles/tokens.css");
const rules = [
  ["UI002-color", /(?:text|bg|border)-(?:red|blue|green|yellow|purple|pink|orange|gray|slate|zinc)-\d{2,3}/],
  ["UI002-hex", /#[0-9a-fA-F]{3,8}\b/],
  ["UI014-transition-all", /\btransition-all\b/],
  ["UI004-radius", /rounded-\[(?!var\()[^\]]+\]/],
  ["UI004-shadow", /shadow-\[(?!var\()[^\]]+\]/],
  ["UI011-z-index", /\bz-\[(?!var\()[^\]]+\]/],
  ["UI010-font-size", /text-\[(?!var\()[^\]]+\]/]
];
let failed = false;

function check(file) {
  if (path.normalize(file).endsWith(tokenOwner)) return;
  const source = fs.readFileSync(file, "utf8");
  for (const [id, re] of rules) if (re.test(source)) { console.error(`${id}: ${file}`); failed = true; }
  if (!file.includes(`${path.sep}components${path.sep}ui${path.sep}`)) {
    if (/<button\b/.test(source)) { console.error(`UI005-raw-button: ${file}`); failed = true; }
    if (/<input\b/.test(source)) { console.error(`UI005-raw-input: ${file}`); failed = true; }
    if (/<select\b/.test(source)) { console.error(`UI005-raw-select: ${file}`); failed = true; }
    if (/<textarea\b/.test(source)) { console.error(`UI005-raw-textarea: ${file}`); failed = true; }
  }
}
function walk(root) {
  if (!fs.existsSync(root)) return;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const file = path.join(root, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(tsx?|jsx?|css)$/.test(entry.name)) check(file);
  }
}
for (const root of roots) walk(root);
if (failed) process.exit(1);
console.log("Design checks OK");
