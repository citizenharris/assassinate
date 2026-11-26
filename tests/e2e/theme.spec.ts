import { expect, test } from "@playwright/test";

const IN_SEASON = new Date("2026-12-01T12:00:00");
const OUT_OF_SEASON = new Date("2026-07-01T12:00:00");
const NEXT_SEASON = new Date("2027-11-20T12:00:00");

test.describe("Christmas theme", () => {
  test.describe("in season", () => {
    test.beforeEach(async ({ page }) => {
      await page.clock.setFixedTime(IN_SEASON);
      await page.goto("/");
    });

    test("is on by default", async ({ page }) => {
      await expect(page.locator("html")).toHaveClass(/theme-christmas/);
    });

    test("can be turned off", async ({ page }) => {
      await page.locator("#theme-btn").click();
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
      await expect(page.locator("#theme-btn")).toHaveAttribute("aria-pressed", "false");
    });

    test("can be turned back on", async ({ page }) => {
      await page.locator("#theme-btn").click();
      await page.locator("#theme-btn").click();
      await expect(page.locator("html")).toHaveClass(/theme-christmas/);
      await expect(page.locator("#theme-btn")).toHaveAttribute("aria-pressed", "true");
    });

    test("stays off after a reload once turned off", async ({ page }) => {
      await page.locator("#theme-btn").click();
      await page.reload();
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
      await expect(page.locator("#theme-btn")).toHaveAttribute("aria-pressed", "false");
    });

    test("stays off when v1.1.0 saved it as off this season", async ({ page }) => {
      await page.evaluate(() => {
        localStorage.setItem("christmasThemeOffYear", "2026");
      });
      await page.reload();
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
    });

    test("comes back on the next season after being turned off", async ({ page }) => {
      await page.locator("#theme-btn").click();
      await page.clock.setFixedTime(NEXT_SEASON);
      await page.reload();
      await expect(page.locator("html")).toHaveClass(/theme-christmas/);
      await expect(page.locator("#theme-btn")).toHaveAttribute("aria-pressed", "true");
    });
  });

  test.describe("out of season", () => {
    test.beforeEach(async ({ page }) => {
      await page.clock.setFixedTime(OUT_OF_SEASON);
      await page.goto("/");
    });

    test("is off", async ({ page }) => {
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
    });

    test("offers no toggle", async ({ page }) => {
      await expect(page.locator("#theme-btn")).toBeHidden();
    });
  });
});
