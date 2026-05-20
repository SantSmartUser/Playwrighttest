const { test, expect } = require('@playwright/test');

test('Handle frames', async ({ page }) => {

    // Open page
    await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');

       // Select 2nd iframe
    await page.waitForTimeout(3000);
    const frame = page.frameLocator('(//iframe)[2]');

    // Locate element inside iframe
    const element = frame.locator('//html/body/div/header/div[3]/a');

    // Scroll into view
    await element.scrollIntoViewIfNeeded();

    // Wait until clickable and click
    await element.click();
    await page.waitForTimeout(3000);

    // Verify the URL
    await expect(page).toHaveURL('https://www.tutorialspoint.com/index.htm');   
});