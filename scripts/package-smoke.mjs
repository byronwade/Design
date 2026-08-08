import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
// npm injects its own cache path into lifecycle scripts. Use an isolated,
// writable cache unless the smoke test receives an explicit override.
const npmCache =
  process.env.DESIGN_NPM_CACHE ?? join(tmpdir(), "byronwade-design-npm-cache");
const packed = spawnSync(npm, ["pack", "--dry-run", "--ignore-scripts", "--json"], {
  cwd: root,
  encoding: "utf8",
  env: { ...process.env, NPM_CONFIG_CACHE: npmCache, npm_config_cache: npmCache },
});

if (packed.error) throw packed.error;
if (packed.status !== 0) {
  process.stderr.write(packed.stderr);
  process.exit(packed.status ?? 1);
}

const [{ files }] = JSON.parse(packed.stdout);
const packageFiles = new Set(files.map(({ path }) => `package/${path}`));
const requiredFiles = [
  "package/LICENSE",
  "package/README.md",
  "package/dist/components/index.d.ts",
  "package/dist/components/index.js",
  "package/dist/components/ui/index.d.ts",
  "package/dist/components/ui/index.js",
  "package/dist/index.d.ts",
  "package/dist/index.js",
  "package/dist/patterns/index.d.ts",
  "package/dist/patterns/index.js",
  "package/dist/styles/tokens.css",
  "package/package.json",
];

for (const path of requiredFiles) {
  assert(packageFiles.has(path), `${path} is missing from the packed package`);
}

for (const path of packageFiles) {
  assert(!path.startsWith("package/harness/"), `${path} leaks the development harness`);
  assert(!path.startsWith("package/tests/"), `${path} leaks repository tests`);
  assert(!path.startsWith("package/scripts/"), `${path} leaks repository build scripts`);
}

const [rootExports, componentExports, primitiveExports, patternExports] = await Promise.all([
  import("@byronwade/design"),
  import("@byronwade/design/components"),
  import("@byronwade/design/components/ui"),
  import("@byronwade/design/patterns"),
]);

const registry = JSON.parse(await readFile(resolve(root, "registry.json"), "utf8"));

for (const [name, entry] of Object.entries(registry.components)) {
  assert(Object.hasOwn(rootExports, name), `${name} is missing from the root export`);
  assert(Object.hasOwn(componentExports, name), `${name} is missing from the components export`);
  if (entry.level === "primitive") {
    assert(Object.hasOwn(primitiveExports, name), `${name} is missing from the UI export`);
  }
}

for (const name of Object.keys(registry.patterns)) {
  assert(Object.hasOwn(rootExports, name), `${name} is missing from the root export`);
  assert(Object.hasOwn(patternExports, name), `${name} is missing from the patterns export`);
}

assert.match(import.meta.resolve("@byronwade/design/tokens.css"), /\/dist\/styles\/tokens\.css$/);

const compiler = join(root, "node_modules", "typescript", "bin", "tsc");
const typecheck = spawnSync(process.execPath, [compiler, "-p", "tsconfig.package-smoke.json"], {
  cwd: root,
  stdio: "inherit",
});

if (typecheck.error) throw typecheck.error;
if (typecheck.status !== 0) process.exit(typecheck.status ?? 1);

console.log(`Package smoke passed (${packageFiles.size} packed files).`);
