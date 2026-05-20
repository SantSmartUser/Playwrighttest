const {test , expect } = require ('@playwright/test');
const { AssertionError } = require('assert/strict');

test ( 'Maltiselectdropdown', async({page})=>{

await page.goto('https://www.letskodeit.com/practice') ;

await page.waitForTimeout(4000); 

await page.locator('#multiple-select-example').selectOption(['Apple','Orange','Peach']) ;



//Assertion 
// 1)Check number of options in dropdown 
//  const options = await page.locator('#multiple-select-example option')
//  await expect(options).toHaveCount(3);


//2)check no of options in dropdown using js array 
// const Options = await page.$$('#multiple-select-example option');
// console.log("Number of options : ", Options.length);
// await expect(Options.length).toBe(3);

// 3)check presence the value in the dropdown 
// const content = await page.locator('#multiple-select-example').textContent();
// // await expect(content.includes('Peach')).toBeTruthy();
// await expect(content.includes('Pineapple')).toBeFalsy();


await page.waitForTimeout(3000); 

})
