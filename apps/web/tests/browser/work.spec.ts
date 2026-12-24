import { expect, test } from "@playwright/test";

test("Work is a separate navbar destination with eight navigable categories", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveCount(0);
  await nav.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  const categories = page.getByRole("navigation", { name: "Work categories" });
  await expect(categories.getByRole("link")).toHaveCount(8);
  await categories.getByRole("link", { name: "Case Studies" }).click();
  await expect(page).toHaveURL(/#case-studies$/);
  await page.locator("#study-style-club summary").click();
  await expect(page.locator("#study-style-club details")).toHaveAttribute("open", "");
  await categories.getByRole("link", { name: "Performance Content" }).click();
  await page.getByRole("button", { name: "Play preview: Style Club" }).click();
  await expect(page.locator("#performance-content video")).toHaveCount(1);
});

test("Work mobile layout scrolls categories without page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/work");
  const categories = page.getByRole("navigation", { name: "Work categories" });
  await categories.getByRole("link", { name: "Yet To See The Light" }).click();
  await expect(page).toHaveURL(/#unreleased$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  await expect(page.locator("#unreleased")).toBeVisible();
});
