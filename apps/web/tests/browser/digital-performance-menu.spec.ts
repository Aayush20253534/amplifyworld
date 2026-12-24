import { expect, test } from "@playwright/test";

test("desktop Digital & Performance opens on hover, supports keyboard dismissal and links to real offerings", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Digital & Performance menu" });
  const panel = page.locator("#digital-performance-menu");
  await expect(panel).toBeHidden();
  await trigger.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel.getByRole("heading", { name: "Organic & Social" })).toBeVisible();
  const performance = panel.getByRole("link", { name: /Performance Marketing/ });
  await performance.hover();
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(panel).toBeVisible();
  await performance.click();
  await expect(page).toHaveURL(/\/services#performance$/);
  await expect(page.locator("#performance")).toBeVisible();
  await expect(panel).toBeHidden();
});

test("mobile Digital & Performance opens on tap and remains within viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const trigger = page.getByRole("button", { name: "Digital & Performance menu" });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator("#digital-performance-menu");
  await expect(panel.getByRole("link", { name: /WhatsApp Marketing/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  await panel.getByRole("link", { name: /WhatsApp Marketing/ }).click();
  await expect(page).toHaveURL(/\/services#whatsapp$/);
  await expect(panel).toBeHidden();
});

test("clicking Digital & Performance opens the full services page instead of toggling the dropdown", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Primary navigation" });
  const label = navigation.getByRole("link", { name: "Digital & Performance", exact: true });
  await label.hover();
  await expect(page.locator("#digital-performance-menu")).toBeVisible();
  await label.click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1, name: "Digital Marketing Services for Growing Businesses" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Book a 30 min strategy call" })).toBeVisible();
  await expect(page.locator("#digital-performance-menu")).toBeHidden();
  await expect(page.locator(".services-offer-card")).toHaveCount(11);
  await expect(page.locator("#influencer")).toHaveCount(1);
});

test("on mobile the label navigates and the separate chevron expands", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Digital & Performance", exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1, name: "Digital Marketing Services for Growing Businesses" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
});
