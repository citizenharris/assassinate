import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const { version } = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };

test.describe("Version", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the app version from package.json", async ({ page }) => {
    await expect(page.locator("#app-version")).toHaveText(`v${version}`);
  });
});
