import { expect, test } from "@playwright/test";

test("About mega menu has all nine links, two features and working destinations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  const label = nav.getByRole("link", { name: "About", exact: true });
  const panel = page.locator("#about-mega-menu");
  await label.hover();
  await expect(panel).toBeVisible();
  await expect(panel.locator(".nav-solution-link")).toHaveCount(9);
  await expect(panel.locator(".nav-solutions-feature")).toHaveCount(2);
  await expect(panel.getByRole("heading", { name: "The Proof" })).toBeVisible();
  const targets = ["/about#who-we-are", "/about#leadership", "/about#how-we-work", "/services", "/about#our-clients", "/portfolio#client-work", "/about#industries", "/contact", "/contact#consultation"];
  for (const [i, target] of targets.entries()) {
    await expect(panel.locator(".nav-solution-link").nth(i)).toHaveAttribute("href", target);
  }
  await panel.getByRole("link", { name: /Our Leadership/ }).click();
  await expect(page).toHaveURL(/\/about#leadership$/);
  await expect(page.locator("#leadership")).toBeVisible();
  await expect(panel).toBeHidden();
  await label.hover();
  await panel.getByRole("link", { name: /Book a Consultation/ }).click();
  await expect(page).toHaveURL(/\/contact#consultation$/);
  await expect(page.locator("#consultation").getByRole("link", { name: /WhatsApp/ })).toBeVisible();
});

test("About and Digital menus are mutually exclusive and support Escape", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const about = page.getByRole("button", { name: "About menu", exact: true });
  const digital = page.getByRole("button", { name: "Digital & Performance menu" });
  await about.hover();
  await expect(page.locator("#about-mega-menu")).toBeVisible();
  await digital.hover();
  await expect(page.locator("#about-mega-menu")).toBeHidden();
  await expect(page.locator("#digital-performance-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(digital).toBeFocused();
  await expect(page.locator("#digital-performance-menu")).toBeHidden();
});

test("mobile About arrow opens the menu while the label opens About", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const arrow = page.getByRole("button", { name: "About menu", exact: true });
  await arrow.click();
  await expect(arrow).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#about-mega-menu")).toBeVisible();
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("#about-mega-menu")).toBeHidden();
});
