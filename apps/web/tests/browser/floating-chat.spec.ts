import {expect,test} from "@playwright/test";
test("floating assistant answers and provides real navigation",async({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:"Open Amply chat"}).click();
  await expect(page.getByRole("region",{name:"Chat with Amply"})).toBeVisible();
  await expect(page.locator(".aw-chat-heading strong")).toHaveText("Amply");
  await page.getByRole("button",{name:"Which services do you offer?"}).click();
  await expect(page.getByRole("log",{name:"Conversation"})).toContainText(/marketing/i);
  await expect(page.locator(".aw-chat-links").first()).toBeVisible();
  await page.getByRole("button",{name:"New conversation"}).click();
  await expect(page.locator(".aw-chat-row")).toHaveCount(1);
  await page.getByRole("button",{name:"Close chat"}).click();
  await expect(page.getByRole("button",{name:"Open Amply chat"})).toBeVisible();
});
test("assistant works on narrow phones",async({page})=>{
 await page.setViewportSize({width:320,height:700});await page.goto("/services");
 await page.getByRole("button",{name:"Open Amply chat"}).click();
 const panel=page.locator(".aw-chat-panel");await expect(panel).toBeVisible();
 const box=await panel.boundingBox();expect(box!.x).toBeGreaterThanOrEqual(0);expect(box!.x+box!.width).toBeLessThanOrEqual(320);
 await page.getByRole("textbox",{name:"Ask a question"}).fill("What is SEO?");
 await page.getByRole("button",{name:"Send message"}).click();
 await expect(page.locator(".aw-chat-row.assistant").last()).toContainText(/SEO|search/i);
});
