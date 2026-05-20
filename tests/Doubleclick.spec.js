const {test,expect} = require ('@playwright/test') ;

// test ('double click ', async ({page})=>{

// await page.goto("https://testautomationpractice.blogspot.com/");

// await page.evaluate(()=> window.scrollBy(0.400));
// await page.waitForTimeout(3000);
// const btcopy= await page.locator("//button:has-text('Copy Text')")

// //double click 

// await btcopy.dblclick();

// const f2 = await page.locator('#field2');

// await expect(f2).toHaveValue('Hello world ') ;

// await page.waitForTimeout(4000);
// })




test('double click', async ({ page }) => {

    await page.goto('https://demo.guru99.com/test/simple_context_menu.html');
    
   await page.waitForTimeout(3000);

    // locator for the button
    const doubleClickBtn = page.locator('button[ondblclick="myFunction()"]');

    // handle alert before triggering it
    // page.on('dialog', async dialog => {
    //     console.log(dialog.message());
    //     await dialog.accept();
    // });
     
   page.once('dialog', dialog => (console.log(dialog.message()), dialog.accept()));

    // double click
    await doubleClickBtn.dblclick();
});

    // const alertmsg = page.on('dialog', dialog => dialog.accept());
    // await expect(alertmsg).toBeTruthy();
            



