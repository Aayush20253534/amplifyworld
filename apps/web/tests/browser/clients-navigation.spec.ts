import { expect, test } from "@playwright/test";

test("Clients replaces Portfolio throughout navigation and preserves the gallery", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav.getByRole("link", { name: "Blog", exact: true })).toHaveCount(0);
  await expect(nav.getByRole("link", { name: "Portfolio", exact: true })).toHaveCount(0);
  await nav.getByRole("link", { name: "Clients", exact: true }).click();
  await expect(page).toHaveURL(/\/clients$/);
  await expect(page.locator("#client-work article")).toHaveCount(9);
  await page.goto("/portfolio");
  await expect(page).toHaveURL(/\/clients$/);
});

test("retired public blog route is not available", async ({ page }) => {
  const response = await page.goto("/blog");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page is not available." })).toBeVisible();
});
