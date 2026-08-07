import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { VIEWPORTS } from "../src/specimens/viewports";
import {
  accessibilityShots,
  baselineShots,
  layoutShots,
  specimenUrl,
} from "./specimen-matrix";

/**
 * Canonical specimen protection.
 *
 * Screenshots prove appearance. Axe proves the parts a screenshot cannot see.
 * Neither proves behavior, and neither replaces the other — see
 * docs/VISUAL_REGRESSION.md.
 */

test.describe("appearance", () => {
  for (const shot of baselineShots()) {
    test(shot.name, async ({ page }) => {
      const { width, height } = VIEWPORTS[shot.viewport];
      await page.setViewportSize({ width, height });
      await page.goto(specimenUrl(shot, { capture: true }));

      // The pinned webfont must be resolved before capture, or the first run
      // measures fallback metrics and every later run disagrees with it.
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("body")).toBeVisible();

      await expect(page).toHaveScreenshot(`${shot.name}.png`, { fullPage: true });
    });
  }
});

test.describe("layout", () => {
  for (const shot of layoutShots()) {
    test(`no horizontal overflow — ${shot.name}`, async ({ page }) => {
      const { width, height } = VIEWPORTS[shot.viewport];
      await page.setViewportSize({ width, height });
      await page.goto(specimenUrl(shot));
      await page.evaluate(() => document.fonts.ready);

      // Wide operational data may scroll inside its own container. The page
      // may not. Asking the window to scroll right is the only honest test:
      // scrollWidth alone reports overflow that is already being clipped.
      const scrolled = await page.evaluate(() => {
        window.scrollTo(9999, 0);
        const x = window.scrollX;
        window.scrollTo(0, 0);
        return x;
      });

      expect(scrolled, "page scrolled horizontally").toBe(0);
    });
  }
});

test.describe("accessibility", () => {
  for (const shot of accessibilityShots()) {
    test(shot.name, async ({ page }) => {
      const { width, height } = VIEWPORTS[shot.viewport];
      await page.setViewportSize({ width, height });
      await page.goto(specimenUrl(shot));
      await page.evaluate(() => document.fonts.ready);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      expect(
        results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.map((node) => node.target.join(" ")),
        })),
      ).toEqual([]);
    });
  }
});
