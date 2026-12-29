import { expect, test } from "@playwright/test";

test("reference-style footer has real links, credibility strip and functional cookie preferences", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const footer = page.locator(".aw-footer");
  await expect(footer.locator(".aw-proof-item")).toHaveCount(3);
  await expect(footer.locator(".aw-footer-grid > *")).toHaveCount(4);
  await expect(footer.getByRole("link", { name: "Sample Work", exact: true })).toHaveAttribute("href", "/work");
  await expect(footer.getByRole("link", { name: "Our Clients", exact: true })).toHaveAttribute("href", "/clients");
  await expect(footer.getByRole("link", { name: "FAQs" })).toHaveAttribute("href", "/services#services-faq-title");
  await footer.getByRole("button", { name: "Cookie Preferences" }).click();
  const dialog = page.getByRole("dialog", { name: "Cookie Preferences" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("checkbox", { name: /Optional analytics/ })).not.toBeChecked();
  await dialog.getByRole("checkbox", { name: /Optional analytics/ }).check();
  await dialog.getByRole("button", { name: "Save preferences" }).click();
  await expect(dialog).toBeHidden();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("amplifyworld-analytics-preference"))).toBe("allowed");
  await footer.getByRole("button", { name: "Cookie Preferences" }).click();
  await dialog.getByRole("checkbox", { name: /Optional analytics/ }).uncheck();
  await dialog.getByRole("button", { name: "Save preferences" }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("amplifyworld-analytics-preference"))).toBe("denied");
});

for (const width of [320, 390, 768, 1440]) {
  test("footer reflows without horizontal overflow at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/contact");
    await expect(page.locator(".aw-footer")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
  });
}

test("footer displays real platform marks in two separate links without asserting unverified partner status", async ({ page }) => {
  await page.goto("/");
  const platforms = page.locator(".aw-platform-logos");
  await expect(platforms.getByRole("link", { name: "Google Ads services" })).toBeVisible();
  await expect(platforms.getByRole("link", { name: "Meta Ads services" })).toBeVisible();
  await expect(platforms.locator("img")).toHaveCount(2);
  for (const image of await platforms.locator("img").all()) {
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
  }
});
