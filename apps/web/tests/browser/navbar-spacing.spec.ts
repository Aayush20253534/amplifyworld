import { expect, test } from "@playwright/test";

for (const width of [1100, 1240, 1440, 1920]) {
  test("desktop navbar has evenly spaced headings at " + width, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto("/");
    const nav = page.getByRole("navigation",{name:"Primary navigation"});
    const layout = await nav.evaluate(node => {
      const items = Array.from(node.children).filter(el => el.matches("a, .nav-solutions")).map(el => el.getBoundingClientRect());
      const gaps = items.slice(1).map((item,i) => item.left-items[i]!.right);
      const brand = document.querySelector(".site-brand")!.getBoundingClientRect();
      const contact = document.querySelector(".desktop-contact")!.getBoundingClientRect();
      return {count:items.length,gaps,brandGap:items[0]!.left-brand.right,contactGap:contact.left-items[items.length-1]!.right};
    });
    expect(layout.count).toBe(5);
    expect(Math.min(...layout.gaps)).toBeGreaterThanOrEqual(19);
    expect(Math.max(...layout.gaps)-Math.min(...layout.gaps)).toBeLessThanOrEqual(1);
    expect(layout.brandGap).toBeGreaterThan(0);
    expect(layout.contactGap).toBeGreaterThan(0);
    await nav.getByRole("link",{name:"Branding",exact:true}).hover();
    await expect(page.locator("#branding-mega-menu")).toBeVisible();
  });
}
