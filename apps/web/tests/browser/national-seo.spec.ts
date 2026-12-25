import {expect,test} from "@playwright/test";
test("national priority pages have distinct search titles and visible buyer content",async({page})=>{
 for(const [path,title,heading] of [
  ["/","Digital Marketing Agency in India","Digital Marketing Agency in India"],
  ["/services/paid-ads-lead-generation","Performance Marketing Company in India","Performance Marketing Company in India"],
  ["/services/seo","SEO Company in India","SEO Company in India"]
 ] as const){
  expect((await page.goto(path))?.status(),path).toBe(200);
  await expect(page).toHaveTitle(new RegExp(title));
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("main h1")).toContainText(heading);
  for(const city of ["Delhi","Noida","Gurugram","Lucknow","Kanpur","Prayagraj"]){
   await expect(page.locator("main")).toContainText(city);
  }
 }
});
