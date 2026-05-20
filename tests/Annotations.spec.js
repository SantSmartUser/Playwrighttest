const {test , expect, chromium } =require ('@playwright/test') ;

//only 
// test('test 1',async ({page})=>{
// console.log("This is test 1 .....");

// })

//skip
// test('test 2',async ({page})=>{
// console.log("This is test 2 .....");

// })

/*test('test 3',async ({page,browserName})=>{
console.log("This is test 3 .....");
if (browserName==="firefox"){

 test.skip();
 
} 
})*/

//Fixme
/*
test ('test 4', async ({page})=>{
test.fixme();
console.log('This is test 4 .....');
})
*/

//Fail ()

// test ('test 5' ,async ({page})=>{
// test.fail(); // expect
// console.log("This is my tet 5 .....") ;
// expect(1).toBe(1); // actual   // Expected to fail, but passed.
//                    // negative test - expect is and actaul is fail then test is pass , actul = expect = test pass              
//                    // If both exp & actual is failed then test pass // negative type asseration 
// })


// condistional fail ()
// test('test 6', async ({page , browserName})=> {
//  console.log('This is my test 6 ....');
//     if(browserName==='firefox') // when browsername is chromium Expected to fail, but passed.

//     {
//       test.fail();
//     }
// })


// slow ()

test('test 7',async ({page})=>{
test.slow(); // if timeout is 1000 then using this method can run the test timeout session not appear 

//test.setTimeout(5000);
console.log("This is test  7 ");
await page.goto("https://testhms.mahaitgov.in/");

})