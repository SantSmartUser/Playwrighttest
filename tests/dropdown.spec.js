const { test , expect} =require ("@playwright/test");

test('dropdown ' , async({page})=>{

await page.goto("https://www.letskodeit.com/practice");

await page.waitForTimeout (3000);
// await page.locator('#carselect').click();
// await page.locator('#carselect').selectOption('Benz');
// await page.locator('#carselect').click();
// await page.locator('#carselect').selectOption({value :'honda'}) ;

// await page.locator('#carselect').click();
// await page.locator('#carselect').selectOption({index :1})
// await page.locator('#carselect').click();
// await page.selectOption("#carselect" , 'Honda');


// const options = await page.locator('#carselect option ');
// await expect (options).toHaveCount(3);

// check no of options in dropdown
// const options = await page.locator('#carselect option ');
// console.log("Number of options : ", options.length);
// await expect (options).toHaveCount(3);

// checke presence of value the dropdown 
const content  = await page.locator('#carselect ').textContent();
await expect (content.includes('Benz')).toBeTruthy();

await page.waitForTimeout(3000);

})