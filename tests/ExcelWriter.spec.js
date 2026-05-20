const { test } = require('@playwright/test');
    
const ExcelWriter = require('./utility/ExcelWriter'); //

test('Write Playwright results to Excel', async ({ page }) => {

    const writer = new ExcelWriter('./Data/Testdat1.xlsx', 0);
   
    
    await page.goto('https://testhms.mahaitgov.in/');

    const title = await page.title();

    writer.writeData(1, 0, 'Home Page Title');

    writer.writeData(1, 1, title);

    writer.writeData(1, 2, 'How are you?');
});