import { expect, test } from "@playwright/test";

test.describe("Module 16 keyboard, motion and functional regressions", () => {
  test("mobile menu opens, Escape restores focus, navigating closes the disclosure", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 850 });
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Open navigation" });
    await expect(menu).toBeVisible();
    await menu.click();
    const close = page.getByRole("button", { name: "Close navigation" });
    await expect(close).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
    await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Portfolio" }).click();
    await expect(page).toHaveURL(/\/portfolio$/);
    await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
  });

  test("portfolio keyboard filters keep one client gallery and preserve website links", async ({ page }) => {
    await page.goto("/portfolio");
    const gallery = page.locator("#client-work");
    await expect(gallery.getByRole("article")).toHaveCount(9);
    await expect(page.getByRole("region", { name: /Portfolio projects/ })).toHaveCount(0);
    const filter = gallery.getByRole("button", { name: "Websites", exact: true });
    await filter.focus();
    await page.keyboard.press("Enter");
    await expect(filter).toBeFocused();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    const styleClub = gallery.getByRole("article", { name: "Style Club" });
    await expect(styleClub.getByRole("link", { name: "Visit website" })).toHaveAttribute("href", "https://www.styleclub.fashion/");
    await expect(gallery.getByRole("article", { name: "Mealoney Perfumes" })).toHaveCount(0);
    await expect(gallery.getByRole("article", { name: "Vriddhi Interior Designer" })).toBeVisible();
  });

  test("blog inline reader keeps same URL path, history Back/Forward, TOC and focus", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByText("4 articles found")).toBeVisible();
    await page.locator(".blog-card").first().click();
    await expect(page).toHaveURL(/\/blog\?article=/);
    const article = page.getByRole("article", { name: /A clearer path from search/i });
    await expect(article).toBeVisible();
    await expect(article.getByRole("heading", { level: 2 })).toBeFocused();
    await expect(page.getByRole("navigation", { name: "In this article" }).getByRole("link").first()).toHaveAttribute("href", /^#article-section-/);
    await page.goBack();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.locator(".blog-reader-placeholder")).toHaveCount(1);
    await page.goForward();
    await expect(page).toHaveURL(/\/blog\?article=/);
    await expect(article).toBeVisible();
    await page.getByRole("button", { name: "Back to articles" }).click();
    await expect(page).toHaveURL(/\/blog$/);
    await page.getByRole("searchbox", { name: "Search articles" }).fill("never-matching-query-999");
    await expect(page.getByText("No matching articles")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByText("4 articles found")).toBeVisible();
  });

  test("direct sample article and unavailable slug stay honest", async ({ page }) => {
    await page.goto("/blog?article=search");
    await expect(page.getByRole("article", { name: /A clearer path from search/i })).toBeVisible();
    await page.goto("/blog?article=does-not-exist");
    await expect(page.getByRole("heading", { name: "Article unavailable" })).toBeVisible();
    await page.getByRole("button", { name: "Back to articles" }).click();
    await expect(page).toHaveURL(/\/blog$/);
  });

  test("reduced motion and keyboard skip are usable without a spinning WebGL scene", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.getByRole("button", { name: "Pause motion" })).toBeDisabled();
    await expect(page.getByRole("button", { name: /Replay/ })).toBeDisabled();
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".hero-visual")).toHaveAttribute("data-hero-state", "complete");
  });

  test("form cannot claim delivery without configured API, including after a retry", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", request => { if (request.method() === "POST") posts.push(request.url()); });
    await page.goto("/contact");
    const form = page.getByRole("form");
    await form.getByRole("button", { name: /Check Inquiry/ }).click();
    await expect(page.getByRole("textbox", { name: "Full Name", exact: true })).toBeFocused();
    await page.getByRole("textbox", { name: "Full Name", exact: true }).fill("Module Sixteen Visitor");
    await page.getByRole("textbox", { name: "Email Address", exact: true }).fill("sample@example.org");
    await page.getByRole("combobox", { name: "Service Interested In" }).selectOption("not-sure");
    await page.getByRole("textbox", { name: "Project Details" }).fill("We would like help planning a growth website.");
    await form.getByRole("button", { name: /Check Inquiry/ }).click();
    await expect(page.getByRole("status")).toContainText("Nothing has been sent");
    await expect(page.getByRole("textbox", { name: "Full Name", exact: true })).toHaveValue("Module Sixteen Visitor");
    expect(posts).toEqual([]);
  });

  // Chromium headless cannot reliably change the browser's actual zoom level.
  // Reflow equivalence is measured by halving the CSS viewport, as real browser
  // zoom would, instead of applying CSS 'html { zoom: 2 }' after layout.
  for (const physicalWidth of [640, 1440]) {
    test("contact reflows for effective 200 percent zoom from " + physicalWidth + "px", async ({ page }) => {
      const effectiveCssWidth = physicalWidth / 2;
      await page.setViewportSize({ width: effectiveCssWidth, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/contact");
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(2);
      await expect(page.getByRole("textbox", { name: "Full Name" })).toBeVisible();
    });
  }
});
