import { expect, test } from "@playwright/test";

for (const [width,height] of [[1024,600],[1280,600],[1366,650],[1366,768],[1440,900],[1920,1080]]) {
  test("homepage hero and both actions fit the desktop viewport "+width+"x"+height, async ({page})=>{
    await page.setViewportSize({width:width!,height:height!});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("/");
    await page.evaluate(()=>document.fonts.ready);
    const hero=page.locator(".cinematic-hero");
    const primary=hero.getByText("Book Free Consultation Call",{exact:true});
    const secondary=hero.getByRole("link",{name:"Explore Our Work"});
    await expect(primary).toBeVisible();
    await expect(secondary).toBeVisible();
    for (const element of [hero,primary,secondary,hero.locator(".hero-scene-controls")]) {
      const bounds=await element.boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds!.y+bounds!.height).toBeLessThanOrEqual(height!+1);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width!+1);
  });
}
test("mobile retains full-width consultation and portfolio actions",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  const hero=page.locator(".cinematic-hero");
  await expect(hero.getByText("Book Free Consultation Call",{exact:true})).toBeVisible();
  await expect(hero.getByRole("link",{name:"Explore Our Work"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});
