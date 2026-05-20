const {test,expect} =require ('@playwright/test');

test('MouseHover' ,async({page})=> {

await page.goto("https://www.letskodeit.com/practice") ;

await page.evaluate(()=> window.scrollBy(0,400));
await page.waitForTimeout(3000);

  const dekstop = await page.locator("#mousehover");
  const mac1 = page.locator("//a[normalize-space()='Reload']") ;

   await dekstop.hover();
   await mac1.hover();

await page.waitForTimeout(3000);

})