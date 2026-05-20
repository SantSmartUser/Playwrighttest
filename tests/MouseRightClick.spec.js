const {test,expect} = require('@playwright/test') 

test('Mouse Right Click', async ({page})=>{

await page.goto("https://www.softwaretestingmentor.com/automation-practice-page-right-click-demo/") ;

const button = await page.locator('//h2[normalize-space()="Right Click Demo"]');

await button.click({button:'right'});

await page.waitForTimeout(3000);

})
