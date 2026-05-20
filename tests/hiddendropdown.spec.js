const {test , expect} =require ('@playwright/test') ;

test ('hiddendropdown', async ({page}) => {

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

await page.waitForTimeout(2000);

await page.getByPlaceholder('Username').click();
await page.getByPlaceholder('Username').fill('Admin');

await page.getByPlaceholder('Password').click();
await page.getByPlaceholder('Password').fill('admin123');

await page.waitForTimeout (8000);
await page.getByRole('button', { name: /Login/i }).click();

await page.waitForTimeout (2000);

await page.getByText('PIM').click();

await page.waitForTimeout (3000);

//await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[6]/div/div[2]/div/div/div[2]/i').click();
await page.locator('//div[@class="oxd-select-text oxd-select-text--focus"]').click();
await page.waitForTimeout (3000);

const options = await page.$$('//div[@role="listbox"]//span');

for(let option of options){

const jobTitle = await option.textContent();
console.log(jobTitle);
}


});
