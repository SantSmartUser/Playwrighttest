const{test ,expect}= require ('@playwright/test') ;

test ('capture screenshot',async ({page})=>{

await page.goto("https://testhms.mahaitgov.in/"); 

await page.waitForTimeout(3000);

//await page.screenshot({path:'tests/ScreenShots/' + Date.now()+ 'Homepage.jpg'} );

//Full page 

})

test('full page',async ({page}) =>{  

await page.goto("https://testhms.mahaitgov.in/") ;

await page.waitForTimeout(2000) ;
await page.screenshot({path:'D:/projects/Playright automation/tests/ScreenShots/' + Date.now()+ 'FullPage.jpg',fullPage:true });

await page.waitForTimeout(2000);
})

test.only('element screenshot ', async ({page}) =>{

await page.goto("https://testhms.mahaitgov.in/") ;
await page.waitForTimeout(3000) ;
await page.locator('//*[@id="root"]/div/div[2]/div[2]/div').screenshot({path:'D:/projects/Playright automation/tests/ScreenShots/' +Date.now +'login.jpg'})
await page.waitForTimeout(2000) ;
})