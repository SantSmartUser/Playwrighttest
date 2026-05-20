const { test, expect } = require('@playwright/test');

test('upload file', async ({ page }) => {

  // Go to the URL
  await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');


  await page.waitForTimeout(3000);

  // Locate the file input element by its type="file"
  const fileInput = await page.locator('input[type="file"]#picture');

  // Upload the file
  await fileInput.setInputFiles('tests/uploadfiles/10th Marksheet.pdf'); 


  await page.waitForTimeout(5000);


});