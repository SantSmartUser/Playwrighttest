import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testcitizenservices.mahaitgov.in/');
  const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
  await page.getByRole('textbox', { name: 'UserName' }).click();
  await page.getByRole('textbox', { name: 'UserName' }).fill('poojam');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('pass@100');
  
  await page.locator('#Captcha').click();
  await page.locator('#Captcha').fill('PAXYZ');
  await page.locator('#DistrictCode_Login').selectOption('MUM');
  await page.getByRole('button', { name: 'लॉग इन' }).click();
  await page.getByRole('button', { name: 'Ok' }).click();
}); 