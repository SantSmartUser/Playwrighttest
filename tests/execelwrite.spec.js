const { test, expect } = require('@playwright/test');
const { readExcelData } = require('./utils/excelUtils');

// Load data before defining tests
const testData = readExcelData('./testData/users.xlsx');

test.describe('Login Data-Driven Tests', () => {
  for (const data of testData) {
    test(`Testing login for ${data.username}`, async ({ page }) => {
      await page.goto('https://example.com');
      
      // Use data from Excel
      await page.fill('#username', data.username);
      await page.fill('#password', data.password);
      await page.click('#login-button');

      // Verify success
      await expect(page).toHaveURL(/dashboard/);
    });
  }
});
