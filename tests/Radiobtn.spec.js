const {test , expect} =require ("@playwright/test");
test('Radio button ', async ({page}) =>{

await page.goto("https://qa-automation-practice.netlify.app/radiobuttons");


await page.waitForTimeout(4000);
await page.locator('#radio-button1').check();

await expect (await page.locator('#radio-button1')).toBeChecked();
await expect (await page.locator('#radio-button1').isChecked()).toBeTruthy();
await expect (await page.locator('#radio-button2').isChecked()).toBeFalsy();

// Correct way to check the "Female" radio button

await page.waitForTimeout(4000);


})

