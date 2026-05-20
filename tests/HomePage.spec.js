

const { test,expect} = require('@playwright/test');
test('Home Page',async ({page})=>{


    await page.goto('https://www.google.com/');
    const pageTitle = await page.title();
    console.log('Page title is :',pageTitle) ;

    await expect(page).toHaveTitle('Google');
    
    
    
   const url = 'https://www.google.com/?zx=1763546227283&no_sw_cr=1';
   
   // Strip the query parameters from the URL
   const baseUrl = new URL(url);
   baseUrl.search = '';  // Remove the query string 

   // Navigate to the base URL
   await page.goto(baseUrl.toString());

   console.log('Navigated to:', baseUrl.toString()); 

   await expect(page).toHaveURL('https://www.google.com/');
   await page.close();
 
   

} 


)