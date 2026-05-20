 const { test, expect } = require('@playwright/test');

 test('Inputbox'  ,async ({ page }) => {

   await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php");

   await page.waitForTimeout(5000); 
   
   await expect (await page.locator("#name")).toBeVisible();
   await expect (await page.locator("#name")).toBeEmpty();
   await expect (await page.locator("#name")).toBeEditable();
   await expect (await page.locator("#name")).toBeEnabled();
   

   await page.locator("#name").fill("Santosh");
   
   await page.waitForTimeout(5000); 
 });