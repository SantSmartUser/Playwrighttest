const { test:base, expect } = require('@playwright/test');
//const { chromium } = require('playwright');

//const { chromium } = require('playwright'); // Importing chromium for browser control
// can use any  name instead of the by default fixture page, but it should be consistent in the test callback as well.

/*
That error is happening because xyz is not a valid Playwright fixture.
In Playwright, the test callback only receives predefined fixtures (like page, browser, context) or custom fixtures you explicitly define. 
Since xyz isn’t defined anywhere, Playwright throws an error at that line.

*/


const test = base.extend({
  xyz: async ({ page }, use) => {
    await use(page);
  },
});


test('successful login', async ({ xyz }) => {
     
  await xyz.goto('https://testhms.mahaitgov.in', );

  await xyz.getByPlaceholder('User Name').waitFor();
  await xyz.getByPlaceholder('User Name').click ();
  await xyz.getByPlaceholder('User Name').fill('Pranay24');
  await xyz.getByPlaceholder('Password').click (); 
  await xyz.getByPlaceholder('Password').fill('Password@123');
  
  await xyz.locator('input.form-control.captchatxt:visible').click();
  
  await xyz.waitForTimeout(20000); 
  
  await xyz.getByRole('button', { name: /LOGIN/i }).click(); //i → case-insensitive (login, LOGIN, Login all match) 
                                                             // So this means: “Find a button whose accessible name contains ‘Login’, ignoring case.”
  await xyz.waitForTimeout(5000); 

});
  