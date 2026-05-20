const {test,expect} = require ("@playwright/test");

test('bootstrap' , async({page})=>{

await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");

await page.waitForTimeout(3000);
//await fetchData();
await page.locator('#justAnInputBox').click();
// const  options = page.locator('div>ul>li') ;
// await expect (options).toHaveCount(23);

// const options =await page.$$('div>ul>li'); 
// await expect(options.length).toBe(23);


const options  = await page.$$('div>ul>li');
for (let option of options)
{
 
const value = await option.textContent();
//console.log("value is ", value )
if (value.includes("choice 3") || value.includes("choice 4")|| value.includes("choice 5") )

{
   await page.waitForTimeout(1000);
   await option.click();
   await page.waitForTimeout(500);
   

}
}
await page.waitForTimeout(2000);
await page.locator('div').filter({ hasText: 'Multi Selection ▼ choice 1 −' }).nth(1).click();

await page.waitForTimeout(2000);

})

