/**
 * Registry validation.
 *
 * The registry is only a discovery surface if it is complete. This check runs
 * in both directions: every registered path must exist, and every source file
 * that defines UI must be registered (UI007). A component that exists but is
 * not registered is invisible to the next agent, which is how duplicates get
 * created.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registry = JSON.parse(fs.readFileSync(path.join(root, "registry.json"), "utf8"));

const failures = [];

/** Files that support the UI layers without themselves being registrable UI. */
const EXEMPT = new Set([
  "src/specimens/index.tsx",
  "src/specimens/types.ts",
  "src/specimens/fixtures.ts",
  "src/specimens/viewports.ts",
]);

/** Directories whose UI-defining files must appear in the registry. */
const OWNED_DIRECTORIES = [
  { dir: "src/components", groups: ["components"] },
  { dir: "src/patterns", groups: ["patterns"] },
  { dir: "src/specimens", groups: ["specimens"] },
];

const VALID_STATES = new Set(["default", "loading", "empty", "no-results", "error", "dense"]);
const VALID_VIEWPORTS = new Set(["desktop", "narrow", "touch"]);
const VALID_PROFILES = new Set(["workbench", "guided", "evidence", "showcase"]);

function collect(dir) {
  const absolute = path.join(root, dir);
  if (!fs.existsSync(absolute)) return [];
  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) return collect(relative);
    return /\.tsx?$/.test(entry.name) ? [relative] : [];
  });
}

function registeredPaths(groups) {
  return new Set(
    groups.flatMap((group) =>
      Object.values(registry[group] ?? {}).map((entry) => entry.path),
    ),
  );
}

// Forward: every registered path resolves to a real file.
for (const group of ["components", "patterns", "specimens"]) {
  for (const [name, entry] of Object.entries(registry[group] ?? {})) {
    if (!entry.path || !fs.existsSync(path.join(root, entry.path))) {
      failures.push(`${group}.${name}: missing file ${entry.path}`);
    }
  }
}

// Reverse: every UI-defining file is registered (UI007).
for (const { dir, groups } of OWNED_DIRECTORIES) {
  const registered = registeredPaths(groups);
  for (const file of collect(dir)) {
    if (EXEMPT.has(file) || registered.has(file)) continue;
    failures.push(`UI007 unregistered ${file} — add it to registry.json or delete it`);
  }
}

// Specimens declare the contract the screenshot harness and agents rely on.
for (const [id, specimen] of Object.entries(registry.specimens ?? {})) {
  if (!registry.patterns?.[specimen.pattern]) {
    failures.push(`specimens.${id}: unknown pattern "${specimen.pattern}"`);
  }
  if (!VALID_PROFILES.has(specimen.profile)) {
    failures.push(`specimens.${id}: invalid profile "${specimen.profile}"`);
  }
  if (!specimen.states?.length) {
    failures.push(`specimens.${id}: declare the states this specimen renders`);
  }
  for (const state of specimen.states ?? []) {
    if (!VALID_STATES.has(state)) failures.push(`specimens.${id}: unknown state "${state}"`);
  }
  if (!specimen.viewports?.length) {
    failures.push(`specimens.${id}: declare at least one screenshot viewport`);
  }
  for (const viewport of specimen.viewports ?? []) {
    if (!VALID_VIEWPORTS.has(viewport)) {
      failures.push(`specimens.${id}: unknown viewport "${viewport}"`);
    }
  }
}

// Every specimen file is reachable from the manifest agents actually read.
const manifest = fs.readFileSync(path.join(root, "src/specimens/index.tsx"), "utf8");
for (const id of Object.keys(registry.specimens ?? {})) {
  if (!manifest.includes(`"${id}"`)) {
    failures.push(`specimens.${id}: not exported from src/specimens/index.tsx`);
  }
}

if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}

console.log("Design registry OK");
