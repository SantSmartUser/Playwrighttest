const {test, expect} = require('@playwright/test');

test('Hard Assert & Soft Assert', async ({page}) => {
  // Open URL
  await page.goto('https://www.saucedemo.com/');   

    // // Hard Assert  
    // const logo = page.locator('.login_logo');   
    // await expect(logo).toBeVisible(); // If this assertion fails, the test will stop immediately and be marked as failed. 
   
   
    //  Soft Assert
    const username = page.locator('#user-name');
    await expect(username).toBeEnabled(); // If this assertion fails, the test will continue to execute the remaining code, but the test will be marked as failed at the end.


});  