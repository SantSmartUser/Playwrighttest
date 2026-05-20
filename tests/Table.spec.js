const {test,expect } =require ('@playwright/test');
const { table } = require('console');

test ('Table pagination' , async({page})=>{

await page.goto("https://practice.expandtesting.com/dynamic-pagination-table");

await page.waitForTimeout(3000);

 await page.evaluate(() => window.scrollBy(0, 400));

const table = await page.locator('#example');

//total no of rows and column  
const columns = await table.locator('thead tr th');
console.log("Number of coulmns : ",await columns.count());
expect (await columns.count()).toBe(6);

const Rows = await  table.locator('tbody tr');
console.log("Number of Rows :" , await Rows.count());
expect(await Rows.count()).toBe(3);


// //2) select checkbox product 3

//  const winrow = Rows.filter({

//      has:page.locator('td'),
//      hasText:'product 1'

//  })

//  await winrow.locator("//tbody/tr[1]/td[7]/a[1]//*[name()='svg']").click();

 // read data from the all pages 

const pages = await page.locator('.pagination li ') ;
console.log("Number pages of the table : " , await pages.count());

for(let p=0;p< await pages.count();p++ ) {

  if(p<0){
   await pages.nth(p).click();

  }

}

 await page.waitForTimeout(3000);


})