import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const compiler = join(root, "node_modules", "typescript", "bin", "tsc");

await rm(dist, { recursive: true, force: true });

const result = spawnSync(process.execPath, [compiler, "-p", "tsconfig.build.json"], {
  cwd: root,
  encoding: "utf8",
  stdio: "inherit",
});

if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

await makeRelativeSpecifiersNodeCompatible(dist);
await mkdir(join(dist, "styles"), { recursive: true });
await copyFile(join(root, "src", "styles", "tokens.css"), join(dist, "styles", "tokens.css"));

async function makeRelativeSpecifiersNodeCompatible(directory) {
  const files = await walk(directory);

  for (const file of files) {
    if (!file.endsWith(".js") && !file.endsWith(".d.ts")) continue;

    const source = await readFile(file, "utf8");
    const patterns = [
      /(\bfrom\s*)(["'])(\.\.?\/[^"']+)\2/g,
      /(\bimport\s*)(["'])(\.\.?\/[^"']+)\2/g,
      /(\bimport\s*\(\s*)(["'])(\.\.?\/[^"']+)\2/g,
    ];
    const rewritten = patterns.reduce(
      (contents, pattern) =>
        contents.replace(pattern, (match, prefix, quote, specifier) => {
          const resolved = resolveSpecifier(file, specifier);
          return resolved === specifier ? match : `${prefix}${quote}${resolved}${quote}`;
        }),
      source,
    );

    if (rewritten !== source) await writeFile(file, rewritten);
  }
}

function resolveSpecifier(file, specifier) {
  if (extname(specifier)) return specifier;

  const moduleFile = resolve(dirname(file), `${specifier}.js`);
  const moduleIndex = resolve(dirname(file), specifier, "index.js");

  if (existsSync(moduleFile)) return `${specifier}.js`;
  if (existsSync(moduleIndex)) return `${specifier}/index.js`;

  throw new Error(
    `Cannot resolve emitted relative specifier ${specifier} in ${relative(root, file)}`,
  );
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }

  return files.sort();
}
