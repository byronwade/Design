import { expect, test, type Page } from "@playwright/test";
import { VIEWPORTS } from "../src/specimens/viewports";
import { specimenUrl } from "./specimen-matrix";

/**
 * Behavior the other suites are blind to.
 *
 * Screenshots prove appearance and axe proves the static accessibility tree.
 * Neither opens anything. Until this file existed, the dialog this system
 * calls a canonical destructive confirmation had never been opened, and three
 * registered primitives had never been rendered at all.
 *
 * What is asserted here is what the constitution actually promises: overlays
 * take focus, return it, and close on Escape; menus and tabs are operable from
 * the keyboard; and a tooltip appears for a keyboard user, not only a mouse.
 */

async function openSpecimen(
  page: Page,
  specimenId: string,
  viewport: keyof typeof VIEWPORTS = "desktop",
) {
  const { width, height } = VIEWPORTS[viewport];
  await page.setViewportSize({ width, height });
  await page.goto(specimenUrl({ specimenId, state: "default", theme: "light" }));
  await page.evaluate(() => document.fonts.ready);
}

test.describe("dialog", () => {
  test("opens, traps focus, closes on Escape, and restores focus", async ({ page }) => {
    await openSpecimen(page, "work-order-detail");

    const trigger = page.getByRole("button", { name: "Cancel work order" });
    await trigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // An overlay without an accessible name is an unlabelled region to a
    // screen reader, however obvious its heading looks.
    await expect(dialog).toHaveAccessibleName(/Cancel WO-4821/);

    // Focus must be inside the dialog, not left behind on the page.
    await expect
      .poll(() => page.evaluate(() => document.activeElement?.closest("[role=dialog]") !== null))
      .toBe(true);

    // Tabbing repeatedly must not escape the dialog.
    for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => document.activeElement?.closest("[role=dialog]") !== null),
    ).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();

    // Returning focus to the trigger is what makes the dialog a detour rather
    // than a place the keyboard user gets stranded.
    await expect(trigger).toBeFocused();
  });

  test("the destructive verb is on the button, not just the heading", async ({ page }) => {
    await openSpecimen(page, "work-order-detail");
    await page.getByRole("button", { name: "Cancel work order" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("button", { name: "Cancel work order" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Keep work order" })).toBeVisible();
  });
});

test.describe("dropdown menu", () => {
  test("opens from the keyboard, moves with arrows, and restores focus", async ({ page }) => {
    await openSpecimen(page, "work-order-detail");

    const trigger = page.getByRole("button", { name: "More work order actions" });
    await trigger.focus();
    await page.keyboard.press("Enter");

    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();

    // Opening from the keyboard lands on the first item — the user should not
    // have to press an extra arrow to reach the top of the menu.
    await expect(page.getByRole("menuitem", { name: "Reassign technician" })).toBeFocused();

    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Reschedule" })).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(menu).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  test("every menu action also exists outside the menu (UI012)", async ({ page }) => {
    await openSpecimen(page, "work-order-detail");

    // The menu is an accelerator. Cancel — the one destructive action — must
    // be reachable without discovering the menu at all.
    await expect(page.getByRole("button", { name: "Cancel work order" })).toBeVisible();
  });
});

test.describe("sheet", () => {
  test("opens, closes on Escape, and restores focus", async ({ page }) => {
    await openSpecimen(page, "work-orders-index");

    const trigger = page.getByRole("button", { name: "More filters" });
    await trigger.click();

    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    await expect(sheet).toHaveAccessibleName(/Filter work orders/);

    await page.keyboard.press("Escape");
    await expect(sheet).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });
});

test.describe("popover", () => {
  test("opens, closes on Escape, and restores focus", async ({ page }) => {
    await openSpecimen(page, "work-orders-index");

    const trigger = page.getByRole("button", { name: "Columns" });
    await trigger.click();
    await expect(page.getByText("Visible columns")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByText("Visible columns")).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });
});

test.describe("tabs", () => {
  test("switch panels with arrow keys", async ({ page }) => {
    await openSpecimen(page, "work-order-detail");

    const work = page.getByRole("tab", { name: "Work" });
    await work.focus();
    await expect(work).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("Reported problem")).toBeVisible();

    await page.keyboard.press("ArrowRight");
    const billing = page.getByRole("tab", { name: "Billing" });
    await expect(billing).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("Billing opens once the technician")).toBeVisible();
    await expect(page.getByText("Reported problem")).not.toBeVisible();
  });
});

test.describe("tooltip", () => {
  test("appears for a keyboard user, and is not the accessible name", async ({ page }) => {
    await openSpecimen(page, "work-order-detail");

    const printButton = page.getByRole("button", { name: "Print work order" });
    // The name comes from the button itself — the tooltip only repeats it.
    await expect(printButton).toHaveAccessibleName("Print work order");

    await printButton.focus();
    await expect(page.getByRole("tooltip")).toBeVisible();
  });
});

/**
 * The overlay layer had no visual baseline at all, because the appearance
 * suite only captures pages as they load and an overlay only exists after an
 * interaction. These four are captured at viewport size rather than full page:
 * an overlay is anchored to the viewport, so a full-page capture would place
 * it against a stretched backdrop it never actually appears on.
 */
test.describe("overlay appearance", () => {
  const overlays = [
    {
      name: "dialog-open",
      specimen: "work-order-detail",
      open: async (page: Page) =>
        page.getByRole("button", { name: "Cancel work order" }).click(),
    },
    {
      name: "sheet-open",
      specimen: "work-orders-index",
      open: async (page: Page) => page.getByRole("button", { name: "More filters" }).click(),
    },
    {
      name: "popover-open",
      specimen: "work-orders-index",
      open: async (page: Page) => page.getByRole("button", { name: "Columns" }).click(),
    },
    {
      name: "menu-open",
      specimen: "work-order-detail",
      open: async (page: Page) =>
        page.getByRole("button", { name: "More work order actions" }).click(),
    },
  ];

  for (const theme of ["light", "dark"] as const) {
    for (const overlay of overlays) {
      test(`${overlay.name}-${theme}`, async ({ page }) => {
        const { width, height } = VIEWPORTS.desktop;
        await page.setViewportSize({ width, height });
        await page.goto(
          specimenUrl({ specimenId: overlay.specimen, state: "default", theme }, { capture: true }),
        );
        await page.evaluate(() => document.fonts.ready);
        await overlay.open(page);
        await expect(page.locator("[data-radix-popper-content-wrapper], [role=dialog]").first()).toBeVisible();

        await expect(page).toHaveScreenshot(`overlay-${overlay.name}-${theme}.png`);
      });
    }
  }
});

test.describe("selection", () => {
  test("selecting a row reveals bulk actions as visible buttons", async ({ page }) => {
    await openSpecimen(page, "work-orders-index");

    await expect(page.getByText("2 selected")).toBeVisible();
    await expect(page.getByRole("button", { name: "Assign technician" })).toBeVisible();

    await page.getByRole("checkbox", { name: "Select WO-4821" }).click();
    await expect(page.getByText("3 selected")).toBeVisible();

    await page.getByRole("button", { name: "Clear selection" }).click();
    await expect(page.getByText("selected", { exact: false })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Assign technician" })).toHaveCount(0);
  });
});

test.describe("precision workbench", () => {
  test("keeps record navigation separate from bulk selection", async ({ page }) => {
    await openSpecimen(page, "precision-workbench");

    await page.getByRole("link", { name: "Add keyboard range selection to the resource index" }).click();
    await expect(
      page.getByRole("complementary", { name: "Details for OPS-418" }),
    ).toBeVisible();

    await page.getByRole("checkbox", { name: /Select OPS-418/ }).click();
    await expect(page.getByText("1 selected")).toBeVisible();
    await expect(page.getByRole("button", { name: "Assign" })).toBeVisible();
  });

  test("moves workspace navigation into a focus-restoring sheet on touch", async ({ page }) => {
    await openSpecimen(page, "precision-workbench", "touch");

    const trigger = page.getByRole("button", { name: "Open workspace navigation" });
    await trigger.click();

    const sheet = page.getByRole("dialog", { name: "Workspace navigation" });
    await expect(sheet).toBeVisible();
    await expect(sheet.getByRole("link", { name: /Issues/ })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await page.keyboard.press("Escape");
    await expect(sheet).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });

  test("keeps the stacked inspector reachable at the narrow viewport", async ({ page }) => {
    await openSpecimen(page, "precision-workbench", "narrow");

    const inspector = page.getByRole("complementary", { name: "Details for OPS-421" });
    await inspector.scrollIntoViewIfNeeded();
    await expect(inspector).toBeVisible();
  });
});

test.describe("adaptive preferences", () => {
  test("exposes the high-contrast token layer without changing component APIs", async ({
    page,
  }) => {
    await openSpecimen(page, "precision-workbench");

    const row = page.locator('[data-slot="resource-row"]').first();
    const standardBorder = await row.evaluate((element) =>
      getComputedStyle(element).borderBottomColor,
    );

    await page.evaluate(() => {
      document.documentElement.dataset.dsContrast = "high";
    });

    const highContrastBorder = await row.evaluate((element) =>
      getComputedStyle(element).borderBottomColor,
    );
    expect(highContrastBorder).not.toBe(standardBorder);
  });

  test("removes owned motion when reduced motion is requested", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { width, height } = VIEWPORTS.desktop;
    await page.setViewportSize({ width, height });
    await page.goto(
      specimenUrl({
        specimenId: "precision-workbench",
        state: "loading",
        theme: "dark",
      }),
    );

    const skeleton = page.locator(".ds-skeleton-motion").first();
    await expect(skeleton).toBeVisible();
    await expect
      .poll(() => skeleton.evaluate((element) => getComputedStyle(element).animationName))
      .toBe("none");
  });
});
