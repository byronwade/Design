/*
 * npm/pnpm run `prepare` (not `prepack`) when a package is installed straight
 * from a git URL, so `prepack` alone leaves a git consumer with no `dist/` and
 * every `@byronwade/design` import unresolved. This is the git-install entry
 * point; it delegates to the same build `prepack` uses.
 */
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const compiler = join(root, "node_modules", "typescript", "bin", "tsc");
const built = join(root, "dist", "index.js");

// `--omit=dev` installs have no compiler. Skipping is only safe when a build
// already exists; otherwise fail loudly rather than ship an empty package.
if (!existsSync(compiler)) {
  if (existsSync(built)) {
    console.warn("[design] prepare: no TypeScript compiler; keeping existing dist/.");
    process.exit(0);
  }

  console.error(
    "[design] prepare: cannot build — TypeScript is missing and dist/ does not exist.\n" +
      "Install dev dependencies (omit `--omit=dev`/`--production`) so the package can build.",
  );
  process.exit(1);
}

const result = spawnSync(process.execPath, [join(root, "scripts", "build-package.mjs")], {
  cwd: root,
  stdio: "inherit",
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
