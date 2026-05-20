
const{test,expect } =require ('@playwright/test')

test('Test 1 ' ,async ({page})=>{

await page.goto("https://hmas.mahait.org/") ;
await page.waitForTimeout(3000);
await expect(page).toHaveTitle("Hostel Management");
await page.waitForTimeout(3000);
})

test('test2',async ({page})=>{

await page.goto("https://testhmsscrutinyworkflow.mahaitgov.in/");
await page.waitForTimeout(5000);
await expect(page).toHaveTitle("Hostel Management System");
await page.waitForTimeout(3000);
})

test('test3',async({page})=>{

await page.goto("https://testdbtprematricapp.mahaitgov.in/Login/Login");
await page.waitForTimeout(3000);
await expect(page).toHaveTitle("MahaIT Portal") ;
await page.waitForTimeout(3000);

}) 

//Reporters _ List, Dot, Json, JUnit & HTML Reporters 