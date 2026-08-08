import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Development-only harness build.
 *
 * The SDK itself ships source, not a bundle — `package.json#files` excludes
 * this directory, so nothing here reaches a consuming project. Its only job is
 * to render the specimen library for humans and for the screenshot harness.
 */
export default defineConfig({
  root: "harness",
  plugins: [react(), tailwindcss()],
  server: { port: 5199, strictPort: true },
  preview: { port: 5199, strictPort: true },
  build: { outDir: "../dist-harness", emptyOutDir: true },
});
