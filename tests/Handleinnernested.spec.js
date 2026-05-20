const {test, expect} = require ('@playwright/test');

test ('inner nested frames',async({page}) => {

await page.goto("https://ui.vision/demo/webtest/frames/");

const frame3 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
//frame3.locator("//input[@name='mytext3']").fill('Hi chinu');
// nested frame

const childFrames= await frame3.childFrames();
childFrames[0].locator('//*[@id="i6"]/div[3]/diV').check();

await page.waitForTimeout (3000);


})
