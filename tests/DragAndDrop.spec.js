const {test,expect} =require ('@playwright/test') ;

test('drag and drop' , async({page})=>{

await page.goto("https://www.tutorialspoint.com/selenium/practice/droppable.php");

await page.waitForTimeout(3000) ;
const drag = page.locator('#draggable') ;
const drop = page.locator('#droppable') ;
//approch 1
// await drag.hover();
// await page.mouse.down();

// await drop.hover();
// await page.mouse.up();

// aproach 2 

await drag.dragTo(drop);

await page.waitForTimeout (5000);


})