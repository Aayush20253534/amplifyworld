import {expect,test} from "@playwright/test";
for(const [width,columns] of [[320,1],[390,1],[768,2],[1024,2],[1280,4],[1440,4]] as const){
 test("audience section uses "+columns+" columns at "+width+"px",async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  const section=page.locator(".home-audiences");
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator(".audience-card")).toHaveCount(4);
  const layout=await section.evaluate(el=>{
    const cards=Array.from(el.querySelectorAll<HTMLElement>(".audience-card"));
    const grid=el.querySelector<HTMLElement>(".audience-grid")!;
    return {columns:getComputedStyle(grid).gridTemplateColumns.split(" ").length,
      overflow:el.scrollWidth>el.clientWidth+1,
      widths:cards.map(c=>({card:c.clientWidth,body:c.querySelector("p")!.getBoundingClientRect().width,action:c.querySelector("a")!.getBoundingClientRect().height})),
      heights:cards.map(c=>c.getBoundingClientRect().height)};
  });
  expect(layout.columns).toBe(columns);
  expect(layout.overflow).toBe(false);
  for(const card of layout.widths){expect(card.body).toBeGreaterThan(card.card*.65);expect(card.action).toBeGreaterThanOrEqual(44);}
  if(columns>1) for(let i=0;i<4;i+=columns){const heights=layout.heights.slice(i,i+columns);expect(Math.max(...heights)-Math.min(...heights)).toBeLessThanOrEqual(1);}
  await expect(section.getByRole("link",{name:"Explore solutions for Startups"})).toHaveAttribute("href","/industries/startups");
 });
}
