import {expect,test} from "@playwright/test";
import {marketingRoutes} from "../../lib/site";
test("every public route has a single coherent entity graph in indexable production",async({page})=>{
 test.setTimeout(180000);
 for(const route of marketingRoutes){
  expect((await page.goto(route))?.status(),route).toBe(200);
  const canonical=await page.locator('link[rel="canonical"]').getAttribute("href").catch(()=>null);
  const scripts=page.locator('script[type="application/ld+json"]');
  if(!canonical){await expect(scripts).toHaveCount(0);continue;}
  await expect(scripts).toHaveCount(1);
  const data=JSON.parse((await scripts.textContent())??"{}");
  expect(data["@context"]).toBe("https://schema.org");
  const graph=data["@graph"] as Record<string,unknown>[];
  const ids=graph.map(node=>node["@id"]);
  expect(new Set(ids).size,route).toBe(ids.length);
  const pageNode=graph.find(node=>node["@id"]===new URL(route,canonical).href+"#webpage");
  expect(pageNode,route).toBeTruthy();
  expect(graph.filter(node=>node["@type"]==="Organization")).toHaveLength(1);
  for(const node of graph.filter(node=>node["@type"]==="Question")){
   await expect(page.getByText(String(node.name),{exact:true}).first()).toBeAttached();
   const answer=node.acceptedAnswer as {text:string};
   await expect(page.getByText(answer.text,{exact:false}).first()).toBeAttached();
  }
 }
});
