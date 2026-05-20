const{test,expect} = require ('@playwright/test') ;

test('video', async ({page}) => {

await page.goto('https://testhms.mahaitgov.in/', );

  await page.getByPlaceholder('User Name').waitFor();
  await page.getByPlaceholder('User Name').click ();
  await page.getByPlaceholder('User Name').fill('Pranay24');
  await page.getByPlaceholder('Password').click (); 
  await page.getByPlaceholder('Password').fill('Password@123');
  
  await page.locator('input.form-control.captchatxt:visible').click();
  
  await page.waitForTimeout(20000); 
  
  await page.getByRole( 'button',{ name: /Login/i }).click(); 
    
  await page.waitForTimeout(5000); 

   /* screen capture when the issue is raised
    trace: 'on-first-retry',
    screenshot:"only-on-failure",
    video:"retain-on-failure" */

 /* screen capture when the issue is not raised
    trace: 'on-first-retry',
    screenshot:"on",
    video:"on" */


} )