import fs from "node:fs";
import path from "node:path";

const registry = JSON.parse(fs.readFileSync("registry.json", "utf8"));
let failed = false;
const fail = (message) => { console.error(message); failed = true; };

if (registry.schemaVersion !== 2) fail("REG001: registry schemaVersion must be 2");
for (const layer of ["tokens", "primitives", "components", "patterns", "product"]) if (!registry.layers?.includes(layer)) fail(`REG002: missing layer ${layer}`);

for (const [name, item] of Object.entries(registry.components ?? {})) {
  if (!item.path || !fs.existsSync(item.path)) fail(`REG003: ${name} points to missing ${item.path ?? "path"}`);
  if (!item.level || !["primitive", "component"].includes(item.level)) fail(`REG004: ${name} has invalid level`);
  if (!item.purpose) fail(`REG005: ${name} needs a purpose`);
}
for (const [name, item] of Object.entries(registry.patterns ?? {})) {
  if (!item.path || !fs.existsSync(item.path)) fail(`REG006: pattern ${name} points to missing ${item.path ?? "path"}`);
  if (!item.purpose) fail(`REG007: pattern ${name} needs a purpose`);
}

const registered = new Set([...Object.values(registry.components ?? {}), ...Object.values(registry.patterns ?? {})].map((item) => path.normalize(item.path)));
for (const root of ["src/components/ui", "src/components/product", "src/patterns"]) {
  if (!fs.existsSync(root)) continue;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isFile() || !/\.(tsx?|jsx?)$/.test(entry.name)) continue;
    const file = path.normalize(path.join(root, entry.name));
    if (!registered.has(file) && !file.endsWith(path.normalize("src/lib/utils.ts"))) fail(`REG008: source owner is not registered: ${file}`);
  }
}

if (failed) process.exit(1);
console.log(`Registry OK: ${Object.keys(registry.components).length} components, ${Object.keys(registry.patterns).length} patterns`);
