const {test , expect} = require ('@playwright/test');

test ( 'autosuggestion ' ,async ({page})=>{

await page.goto("https://www.google.com/");

await page.waitForTimeout(3000);


await page.locator('#APjFqb').click();
await page.locator('#APjFqb').fill('selenium');


await page.waitForSelector('li/div/text)')

const fromoptions = await page.$$ ("li/div/text)");

for(let option of fromoptions){


    const value = await option.textContent(); 
    console.log(value)
}

await page.waitForTimeout(4000);


//await page.locator(':text-is("From")').fill('Mum');



});