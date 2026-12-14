import { expect, test } from "@playwright/test";

test("featured portfolio is responsive and loads the venue preview only on request", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const videoRequests: string[] = [];
  await page.route("**/portfolio/reels/*.mp4", route => {
    videoRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto("/portfolio");
  const section = page.locator("#client-work");
  await expect(section.getByRole("article")).toHaveCount(8);
  await expect(section.locator("article img")).toHaveCount(8);
  await expect(section.getByRole("link", { name: /Instagram (profile|reel)$/ })).toHaveCount(8);
  await expect(section.getByRole("link", { name: "CASA Hotel Instagram reel" })).toHaveAttribute("href", /instagram[.]com\/lavida_restro\/reel\//);
  await expect(section.getByRole("link", { name: "Mealoney Perfumes Instagram profile" })).toHaveAttribute("href", "https://www.instagram.com/the.mealoney/");
  await expect(section.getByRole("article", { name: "Mealoney Perfumes" })).toContainText("Social media management");
  await expect(section.getByRole("article", { name: "Rouché Café" }).getByRole("link", { name: "Visit website" })).toHaveAttribute("href", "https://www.rouchecafe.com/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  expect(videoRequests).toHaveLength(0);
  await expect(section.locator("video")).toHaveCount(0);
  await section.getByRole("button", { name: "Play Barcode Varanasi video preview" }).click();
  await expect(section.getByRole("article", { name: "Barcode Varanasi" }).getByRole("link", { name: "Watch full reel" })).toHaveAttribute("href", "https://www.instagram.com/barcodevaranasi/reel/Dgpf4avyyOV/");
  await expect.poll(() => videoRequests.length).toBeGreaterThan(0);
  await section.getByRole("button", { name: "SEO & GEO" }).click();
  await expect(section.getByRole("article")).toHaveCount(1);
  await expect(section.getByRole("article", { name: "Rouché Café" })).toBeVisible();
  await expect(section.getByRole("button", { name: "SEO & GEO" })).toHaveAttribute("aria-pressed", "true");
});
