import { expect,test } from "@playwright/test";
import { marketingRoutes } from "../../lib/site";

test("all public pages are discoverable through the HTML sitemap without JavaScript",async({browser,baseURL})=>{
 test.setTimeout(180000);
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});
 try {
  const page=await context.newPage();
  expect((await page.goto("/sitemap"))?.status()).toBe(200);
  const links=await page.locator("main a[href]").evaluateAll(items=>items.map(a=>a.getAttribute("href")));
  for(const route of marketingRoutes.filter(p=>p!=="/sitemap")) expect(links,route).toContain(route);
  for(const route of marketingRoutes){
   const response=await page.goto(route);
   expect(response?.status(),route).toBe(200);
   await expect(page.locator("main h1"),route).toHaveCount(1);
   await expect(page.locator("main h1"),route).toBeVisible();
   expect((await page.title()).length,route).toBeGreaterThan(5);
   expect(await page.locator('meta[name="description"]').getAttribute("content"),route).toBeTruthy();
   const missingAlt=await page.locator("main img:not([alt])").count();
   expect(missingAlt,route).toBe(0);
  }
 }finally{await context.close();}
});
test("invalid service and branding routes return 404; admin is explicitly nonindexable",async({request})=>{
 for(const route of ["/services/not-a-real-service","/branding/not-a-real-service","/industries/not-a-real-industry"]){
  expect((await request.get(route)).status(),route).toBe(404);
 }
 const admin=await request.get("/admin");
 expect(admin.headers()["x-robots-tag"]).toContain("noindex");
});
