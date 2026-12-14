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
  await expect(section.getByRole("article")).toHaveCount(9);
  await expect(section.locator("article img")).toHaveCount(9);
  await expect(section.getByRole("link", { name: /Instagram (profile|reel)$/ })).toHaveCount(9);
  await expect(section.getByRole("link", { name: "CASA Hotel Instagram reel" })).toHaveAttribute("href", /instagram[.]com\/lavida_restro\/reel\//);
  await expect(section.getByRole("link", { name: "Mealoney Perfumes Instagram profile" })).toHaveAttribute("href", "https://www.instagram.com/the.mealoney/");
  const vriddhi = section.getByRole("article", { name: "Vriddhi Interior Designer" });
  await expect(vriddhi.getByRole("link", { name: "Visit website" })).toHaveAttribute("href", "https://vriddhi-interior-design.vercel.app/");
  await expect(vriddhi.getByRole("link", { name: "Vriddhi Interior Designer Instagram profile" })).toHaveAttribute("href", "https://www.instagram.com/vriddhi_interior/");
  await expect(vriddhi.getByRole("link", { name: "Watch full reel" })).toHaveAttribute("href", "https://www.instagram.com/p/DgAx-oITwuM/");
  await expect(section.getByRole("article", { name: "Mealoney Perfumes" })).toContainText("Social media management");
  await expect(section.getByRole("article", { name: "Rouché Café" }).getByRole("link", { name: "Visit website" })).toHaveAttribute("href", "https://www.rouchecafe.com/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  expect(videoRequests).toHaveLength(0);
  await expect(section.locator("video")).toHaveCount(0);
  await section.getByRole("button", { name: "Play preview: Barcode Varanasi" }).click();
  await expect(section.getByRole("article", { name: "Barcode Varanasi" }).getByRole("link", { name: "Watch full reel" })).toHaveAttribute("href", "https://www.instagram.com/barcodevaranasi/reel/Dgpf4avyyOV/");
  await expect.poll(() => videoRequests.length).toBeGreaterThan(0);
  await section.getByRole("button", { name: "SEO & GEO" }).click();
  await expect(section.getByRole("article")).toHaveCount(1);
  await expect(section.getByRole("article", { name: "Rouché Café" })).toBeVisible();
  await expect(section.getByRole("button", { name: "SEO & GEO" })).toHaveAttribute("aria-pressed", "true");
});

test("wide portfolio keeps reel covers compact and reveals later cards as they enter view", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/portfolio");
  const section = page.locator("#client-work");
  const first = section.getByRole("article", { name: "Style Club" });
  const last = section.getByRole("article", { name: "Vriddhi Interior Designer" });
  await expect(last).toHaveAttribute("data-entry", "waiting");
  const width = await section.locator("article img").first().evaluate(img => img.getBoundingClientRect().width);
  expect(width).toBeLessThanOrEqual(180);
  const topPadding = await page.locator("[data-portfolio-hero]").evaluate(hero => Number.parseFloat(getComputedStyle(hero).paddingTop));
  expect(topPadding).toBeLessThan(56);
  await first.scrollIntoViewIfNeeded();
  await expect(first).toHaveAttribute("data-entry", "shown");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveAttribute("data-entry", "shown");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1920);
});
