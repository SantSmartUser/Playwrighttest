const {test,expect} =require ('@playwright/test') ;

test('copy and paste',async ({page})=>{

await page.goto("https://www.diffchecker.com/");

await page.waitForTimeout(4000);
 
await page.locator('//div[@aria-label="Original text input"]').click();
await page.locator('//div[@aria-label="Original text input"]').fill("How are you santosh how are you doing today");

//ctrl A slect all the text 
await page.waitForTimeout(2000);
await page.keyboard.press('Control+A');

//ctrl C copy all the text

await page.keyboard.press('Control+C')
await page.waitForTimeout(2000); 
//Tab 
await page.keyboard.down('Tab');
await page.keyboard.down('Tab');
await page.waitForTimeout(2000);

//ctrl V copy all the text
await page.waitForTimeout(2000);
await page.keyboard.press('Control+V');

await page.waitForTimeout(3000);

})