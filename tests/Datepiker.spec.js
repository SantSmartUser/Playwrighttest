const{test, expect} =require ('@playwright/test') ;
const { title } = require('process');

test('datepicker ' , async ({page}) =>{

await page.goto("https://testautomationcentral.com/demo/date_picker.html");

// await page.locator('#date-picker').click ();
// await page.fill('#date-picker','09/07/2025');

//2) date picker
const year = "2025";
const month= "December";
const date = "31";

await page.click('#date-picker');
while (true){
const currentYear= await page.locator('.ui-datepicker-year').textContent();
const currentMonth= await page.locator('.ui-datepicker-month').textContent();

if (currentYear == year && currentMonth == month){

    break ;
}
await page.locator('[title="Next"]').click();

}
 const dates = await page.$$("//a[@class='ui-state-default']");

 //date selection using the loop 
//  for(const dt of dates ){


//     if(await dt.textContent()==date){

//         await dt.click();
//         break;
//     }
//  }

//date selection without loop 

await page.click(`//a[@class='ui-state-default'][text()='${date}']`);

await page.waitForTimeout(5000);

}) 