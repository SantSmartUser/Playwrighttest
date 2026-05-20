const {test , expect }  = require ('@playwright/test') ;
// const { skip } = require('node:test');

// test.skip( 'Alerts ' , async ({page})=> {

// page.goto("https://www.letskodeit.com/practice")

// await page.waitForTimeout(3000);
// page.on('dialog', async dialog =>{

// expect(dialog.type()).toContain('alert');
// expect(dialog.message()).toContain('Hello , share this practice page and share your knowledge') ;
// await dialog.accept();
// })

// await page.click('//input[@id="alertbtn"]');
// await page.waitForTimeout(4000);

test('Confirmation with ok ' , async ({page})=> {

page.goto("https://www.letskodeit.com/practice");

await page.waitForTimeout(4000);

page.on('confirm', async dialog =>{
await page.waitForTimeout(2000);
expect(dialog.type()).toContain('confirm');
expect(dialog.message()).toContain('Hello , Are you sure you want to confirm?') ;
await dialog.dismiss();//close diaolog box click cancel button 
//await dialog.accept();//close diaolog box click ok button 
})

await page.click('//input[@id="confirmbtn"]');
await page.waitForTimeout(4000);

})
// })