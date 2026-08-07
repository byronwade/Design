import { defineConfig } from "@playwright/test";

const PORT = 5199;

/**
 * Screenshot baselines are only evidence if two runs of the same commit
 * produce the same pixels. Everything here exists to remove a source of
 * difference:
 *
 * - The Playwright version is pinned exactly, so every environment downloads
 *   the same Chromium build. A different build is a different rasterizer.
 * - The harness pins a webfont, so `system-ui` never resolves to whatever the
 *   host happens to have installed.
 * - Reduced motion is forced, animations are disabled at capture, and the
 *   caret is hidden — a blinking caret alone will flip pixels between runs.
 * - `scale: "css"` keeps images at 1x rather than the device ratio.
 *
 * A small residual tolerance remains for anti-aliasing differences across
 * kernels. It is deliberately tight enough that a moved border still fails.
 */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"]],
  snapshotPathTemplate: "tests/baselines/{arg}{ext}",
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
    launchOptions: {
      args: ["--font-render-hinting=none", "--disable-lcd-text", "--force-color-profile=srgb"],
    },
  },
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      maxDiffPixelRatio: 0.002,
    },
  },
  webServer: {
    command: "npm run harness:build && npm run harness:preview",
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
