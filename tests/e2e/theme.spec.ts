import { expect, test, type Page } from "@playwright/test";

const IN_SEASON = new Date("2026-12-01T12:00:00");
const OUT_OF_SEASON = new Date("2026-07-01T12:00:00");
const NEXT_SEASON = new Date("2027-11-20T12:00:00");

async function pickTheme(page: Page, theme: string): Promise<void> {
  await page.locator("#theme-btn").click();
  await page.locator(`.theme-option[data-xmas-theme="${theme}"]`).click();
}

// The title icons are drawn by CSS, so read them from the computed style:
// the daggers as text content, each theme's icon as a background image.
function titleIcon(page: Page): Promise<{ content: string; image: string }> {
  return page
    .locator(".title-icon")
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el, "::before");
      return { content: style.content, image: style.backgroundImage };
    });
}

test.describe("Christmas theme", () => {
  test.describe("in season", () => {
    test.beforeEach(async ({ page }) => {
      await page.clock.setFixedTime(IN_SEASON);
      await page.goto("/");
    });

    test("is on by default", async ({ page }) => {
      await expect(page.locator("html")).toHaveClass(/theme-christmas/);
    });

    test("is the holly theme by default", async ({ page }) => {
      await expect(page.locator("html")).toHaveAttribute("data-xmas-theme", "holly");
    });

    test("keeps the picker closed until asked", async ({ page }) => {
      await expect(page.locator("#theme-menu")).toBeHidden();
      await page.locator("#theme-btn").click();
      await expect(page.locator("#theme-menu")).toBeVisible();
      await expect(page.locator("#theme-btn")).toHaveAttribute("aria-expanded", "true");
    });

    test("closes the picker on Escape", async ({ page }) => {
      await page.locator("#theme-btn").click();
      await page.keyboard.press("Escape");
      await expect(page.locator("#theme-menu")).toBeHidden();
    });

    for (const theme of ["holly", "candy-cane"]) {
      test(`can switch to ${theme}`, async ({ page }) => {
        await pickTheme(page, theme);
        await expect(page.locator("html")).toHaveAttribute("data-xmas-theme", theme);
        await expect(page.locator(`.theme-option[data-xmas-theme="${theme}"]`)).toHaveAttribute(
          "aria-pressed",
          "true"
        );
        await expect(page.locator("#theme-menu")).toBeHidden();
      });
    }

    test("remembers the chosen theme after a reload", async ({ page }) => {
      await pickTheme(page, "candy-cane");
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-xmas-theme", "candy-cane");
    });

    for (const theme of ["candy-cane", "holly"]) {
      test(`replaces the title daggers with the ${theme} icon`, async ({ page }) => {
        await pickTheme(page, theme);
        const icon = await titleIcon(page);
        expect(icon.content).toBe('""');
        // Vite inlines the small SVGs as data URIs, so the file names are gone.
        expect(icon.image).toContain("image/svg+xml");
      });
    }

    for (const [theme, font] of [
      ["candy-cane", "Mountains of Christmas"],
      ["holly", "Cinzel Decorative"],
    ]) {
      test(`sets the ${theme} title in ${font}, in capitals`, async ({ page }) => {
        await pickTheme(page, theme);
        const title = page.locator("h1");
        await expect(title).toHaveCSS("font-family", new RegExp(`^"${font}"`));
        await expect(title).toHaveCSS("text-transform", "uppercase");
      });
    }

    test("draws a different title icon for each theme", async ({ page }) => {
      const holly = await titleIcon(page);
      await pickTheme(page, "candy-cane");
      const candyCane = await titleIcon(page);
      expect(holly.image).not.toBe(candyCane.image);
    });

    test("can be turned off", async ({ page }) => {
      await pickTheme(page, "off");
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
      await expect(page.locator('.theme-option[data-xmas-theme="off"]')).toHaveAttribute(
        "aria-pressed",
        "true"
      );
    });

    test("can be turned back on", async ({ page }) => {
      await pickTheme(page, "off");
      await pickTheme(page, "candy-cane");
      await expect(page.locator("html")).toHaveClass(/theme-christmas/);
      await expect(page.locator("html")).toHaveAttribute("data-xmas-theme", "candy-cane");
    });

    test("stays off after a reload once turned off", async ({ page }) => {
      await pickTheme(page, "off");
      await page.reload();
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
    });

    test("stays off when v1.1.0 saved it as off this season", async ({ page }) => {
      await page.evaluate(() => {
        localStorage.setItem("christmasThemeOffYear", "2026");
      });
      await page.reload();
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
    });

    test("comes back on the next season after being turned off", async ({ page }) => {
      await pickTheme(page, "off");
      await page.clock.setFixedTime(NEXT_SEASON);
      await page.reload();
      await expect(page.locator("html")).toHaveClass(/theme-christmas/);
    });

    test("comes back as the chosen theme the next season", async ({ page }) => {
      await pickTheme(page, "candy-cane");
      await pickTheme(page, "off");
      await page.clock.setFixedTime(NEXT_SEASON);
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-xmas-theme", "candy-cane");
    });
  });

  test.describe("out of season", () => {
    test.beforeEach(async ({ page }) => {
      await page.clock.setFixedTime(OUT_OF_SEASON);
      await page.goto("/");
    });

    test("keeps the daggers in the title", async ({ page }) => {
      expect((await titleIcon(page)).content).toBe('"🔪"');
    });

    test("is off", async ({ page }) => {
      await expect(page.locator("html")).not.toHaveClass(/theme-christmas/);
    });

    test("offers no picker", async ({ page }) => {
      await expect(page.locator("#theme-btn")).toBeHidden();
      await expect(page.locator("#theme-menu")).toBeHidden();
    });
  });
});
