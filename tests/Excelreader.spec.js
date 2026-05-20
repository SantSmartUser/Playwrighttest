 import { test } from '@playwright/test';
 import * as XLSX from 'xlsx';
 import path from 'path';

const userDatafile = path.join(__dirname, '../data/UserData.xlsx');

test('Login to application', async ({ page }) => {
  const workbook = XLSX.readFile(userDatafile);
  const worksheet = workbook.Sheets['Sheet1'];
  const xlsToJson = XLSX.utils.sheet_to_json(worksheet);

  console.log(xlsToJson);

  // FIXED: correct index and correct column names
  const username = xlsToJson[0]['Username ']; // space after Username
  const password = xlsToJson[0]['Password'];

  if (!username || !password) {
    throw new Error('Username or Password missing in Excel');
  }

  await page.goto('https://portal.mediassist.in/Home.aspx');

  await page.getByRole('textbox', { name: 'Username :' }).fill(username);
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('textbox', { name: 'Password :' }).fill(password);
  await page.getByRole('button', { name: /Sign in/i }).click();

  await page.waitForTimeout(5000);
});


