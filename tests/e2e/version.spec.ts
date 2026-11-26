import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const { version } = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };

test("shows the app version from package.json", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#app-version")).toHaveText(`v${version}`);
});
