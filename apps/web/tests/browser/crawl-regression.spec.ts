import {expect,test} from "@playwright/test";
import {marketingRoutes} from "../../lib/site";
test("all marketing pages have concise titles and valid image attributes",async({page})=>{
 test.setTimeout(180000);
 for(const route of marketingRoutes){
  expect((await page.goto(route))?.status(),route).toBe(200);
  expect((await page.title()).length,route).toBeLessThanOrEqual(60);
  await expect(page.locator("main h1")).toHaveCount(1);
  expect(await page.locator("img:not([alt])").count(),route).toBe(0);
  const photos=await page.locator('img[src*="_next/image"]').evaluateAll(items=>items.map(item=>({src:item.getAttribute("src"),width:item.getAttribute("width"),height:item.getAttribute("height")})));
  for(const img of photos) expect(Boolean(img.width&&img.height),route+" "+img.src).toBe(true);
 }
});
