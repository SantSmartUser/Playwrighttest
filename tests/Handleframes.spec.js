const {test, expect } = require ('@playwright/test')

test ('Handle frames',async({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/") ;

await page.waitForFunction(3000);

//total number of frames 
// const allframes = page.frames();
// console.log("Numbers of frames : " , allframes.length);

//ch 1: using name or url 

// const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
// await frame1.fill("[name ='mytext1']",'Santosh');

//approach 2 using frame locator

const inputbox =page.frameLocator(("frame[src='frame_1.html']")).locator("[name ='mytext1']");
inputbox.fill("Hi Santosh") ;


await page.waitForTimeout(5000);

})