const {test , expect} =require ('@playwright/test') ;

test ('trace ' , async ({page}) => {

 await page.goto('https://testhms.mahaitgov.in/', );

  await page.getByPlaceholder('User Name').waitFor();
  await page.getByPlaceholder('User Name').click ();
  await page.getByPlaceholder('User Name').fill('Pranay24');
  await page.getByPlaceholder('Password').click (); 
  await page.getByPlaceholder('Password').fill('Password@123');
  
  await page.locator('input.form-control.captchatxt:visible').click();
  
  await page.waitForTimeout(20000); 
  
  await page.getByRole('button',{ name: /Login/ }).click(); 
    
  await page.waitForTimeout(5000); 

})
 
// save  the program and run commnand 
// in playwright.config.js file we have set trace to "on" so it will generate trace for all the test cases and save in test-results folder. we can open that trace file in trace viewer and analyze the test execution step by step.
// step 1 hit command "npx playwright test tests/Tracing.spec.js --headed"  . 
// step 2. enter this command "npx playwright show-trace test-results\Tracing-trace-\trace.zip"