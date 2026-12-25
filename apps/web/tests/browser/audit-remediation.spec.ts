import { expect,test } from "@playwright/test";
import { marketingRoutes } from "../../lib/site";
test("public pages start with H1, use concise descriptions and label links",async({page})=>{
 test.setTimeout(180000);
 for(const route of marketingRoutes){
  const response=await page.goto(route);
  expect(response?.status(),route).toBe(200);
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("h1,h2,h3,h4,h5,h6").first(),route).toHaveJSProperty("tagName","H1");
  const description=await page.locator('meta[name="description"]').getAttribute("content");
  expect(description?.length??0,route).toBeLessThanOrEqual(155);
  expect(description?.length??0,route).toBeGreaterThan(60);
  expect(await page.locator("img:not([alt])").count(),route).toBe(0);
  for(const link of await page.locator("a[href]").evaluateAll(items=>items.map(a=>({href:a.getAttribute("href"),label:a.getAttribute("aria-label")||a.textContent?.trim()||a.querySelector("img")?.alt||""})))){
   expect(link.label,route+" "+link.href).not.toBe("");
  }
  expect(response?.headers()["x-frame-options"],route).toBe("DENY");
  expect(response?.headers()["content-security-policy"],route).toContain("frame-ancestors 'none'");
 }
});
