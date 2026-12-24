import { expect,test } from "@playwright/test";
const routes: [string,string][]=[["/","Digital Marketing Agency"],["/services","Digital Marketing Services"],["/services/seo","SEO Services"],["/services/app-development","Mobile App Development Company"],["/services/website-development","Website Development Company"],["/services/paid-ads-lead-generation","Performance Marketing Agency"],["/services/social-media-video","Social Media Marketing Agency"],["/industries/startups","Digital Marketing Agency for Startups"],["/industries/ecommerce","Ecommerce Digital Marketing Agency"],["/industries/b2b","B2B Digital Marketing Agency"],["/industries/businesses","Digital Marketing for Small and Growing Businesses"],["/locations/delhi-ncr","Digital Marketing Agency Serving Delhi NCR"],["/pricing","Digital Marketing Agency Pricing"],["/contact","Book a Digital Marketing Consultation"],["/work","Digital Marketing & Development Portfolio"],["/clients","Our Clients"],["/branding","Branding Solutions"]];
test("SEO routes render unique titles, descriptive metadata and one meaningful H1",async({page})=>{
 test.setTimeout(120000);
 const titles=new Set<string>();
 for(const [route,heading] of routes){
   expect((await page.goto(route))?.status(),route).toBe(200);
   await expect(page.locator("main h1")).toHaveCount(1);
   await expect(page.locator("main h1")).toContainText(heading);
   const title=await page.title();expect(titles.has(title),route).toBe(false);titles.add(title);
   expect((await page.locator('meta[name="description"]').getAttribute("content"))?.length??0).toBeGreaterThan(60);
 }
});
test("legacy workbook URLs resolve to canonical destinations rather than duplicates",async({page})=>{
 for(const [from,to] of [["/services/digital-marketing","/services"],["/services/performance-marketing","/services/paid-ads-lead-generation"],["/services/social-media-marketing","/services/social-media-video"],["/locations/prayagraj","/prayagraj"]] as const){
  await page.goto(from);expect(new URL(page.url()).pathname).toBe(to);
 }
});
