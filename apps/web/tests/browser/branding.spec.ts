import { expect, test } from "@playwright/test";

test("branding has the reference navigation order, hover menu, ten services and functional destinations", async ({ page }) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const nav = page.getByRole("navigation", {name:"Primary navigation"});
  await expect(nav.getByRole("link", {name:"Contact",exact:true})).toHaveCount(0);
  const label = nav.getByRole("link", {name:"Branding",exact:true});
  await label.hover();
  const panel = page.locator("#branding-mega-menu");
  await expect(panel).toBeVisible();
  await expect(panel.locator(".nav-solutions-column")).toHaveCount(3);
  await expect(panel.locator(".nav-solution-link")).toHaveCount(10);
  await expect(panel.locator(".nav-solutions-feature")).toHaveCount(2);
  await label.click();
  await expect(page).toHaveURL(/\/branding$/);
  await expect(page.getByRole("heading",{level:1,name:"Branding Solutions"})).toBeVisible();
  await expect(page.locator(".services-offer-card")).toHaveCount(10);
  await page.getByRole("link",{name:"Explore Brand Identity Development",exact:true}).click();
  await expect(page).toHaveURL(/\/branding\/brand-identity$/);
  await expect(page.getByRole("heading",{level:1,name:"Brand Identity Development"})).toBeVisible();
  await page.getByRole("link",{name:"Book a discovery call",exact:false}).click();
  await expect(page).toHaveURL(/\/contact#consultation$/);
});

test("branding mobile disclosure, FAQ and no overflow", async ({page}) => {
  await page.setViewportSize({width:390,height:850});
  await page.goto("/");
  await page.getByRole("button",{name:"Open navigation"}).click();
  await page.getByRole("button",{name:"Branding menu",exact:true}).click();
  await expect(page.locator("#branding-mega-menu")).toBeVisible();
  await page.getByRole("link",{name:"All branding solutions",exact:false}).click();
  await expect(page).toHaveURL(/\/branding$/);
  await page.locator("#branding-faq summary").first().click();
  await expect(page.locator("#branding-faq details").first()).toHaveAttribute("open","");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});
