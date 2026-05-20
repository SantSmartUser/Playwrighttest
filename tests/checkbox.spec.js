const {test, expect} = require ('@playwright/test')

test('check box ' , async ({ page })=> {

await page.goto("https://qa-automation-practice.netlify.app/checkboxes");


await page.waitForTimeout(3000);

await page.locator("#checkbox1").check();

await expect (await page.locator('#checkbox1')).toBeChecked();
await expect (await page.locator('#checkbox1').isChecked()).toBeTruthy();
await expect (await page.locator('#checkbox2').isChecked()).toBeFalsy();


await page.waitForTimeout(4000);


const checkboxLocators=[

"#checkbox1",
"#checkbox3"
];

for (const locator of checkboxLocators)
{

    await page.locator(locator).isChecked();
     
}

for (const locator of checkboxLocators)

    if (await page.locator(locator).isChecked())
{

    await page.locator(locator).uncheck();

}
await page.waitForTimeout(4000);

})