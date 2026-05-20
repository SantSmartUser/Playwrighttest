const {test , expect } = require('@playwright/test');

test('Assertions', async ({ page }) => {   

//open URL
await page.goto('https://www.saucedemo.com/');

//1) expect.toHaveURL
await expect(page).toHaveURL('https://www.saucedemo.com/');

//2) expect.toHaveTitle 
await expect(page).toHaveTitle('Swag Labs');

//3) expect.toVisible
const logo = page.locator('.login_logo');
await expect(logo).toBeVisible();

//4) expect.toEnabled
const username = page.locator('#user-name');
await expect(username).toBeEnabled();

//5) expect.toDisabled
//const loginButton = page.locator('#login-button');
//await expect(loginButton).toBeDisabled();

// //6) expect.toHaveText
// const errorMessage = page.locator('[data-test="error"]');
// await expect(errorMessage).toHaveText('Epic sadface: Username is required');

//7) expect.toHaveAttribute
const password = page.locator('#password');
await expect(password).toHaveAttribute('placeholder', 'Password');

//8) expect.tochecked
// const rememberMeCheckbox = page.locator('#remember-me');                   
// await expect(rememberMeCheckbox).toBeChecked();

//9) expect.toHaveClass

const loginButton = page.locator('#login-button');
await expect(loginButton).toHaveClass(/btn_action/);

//10) expect.toHaveCount
//const productItems = page.locator('.inventory_item');
//await expect(productItems).toHaveCount(6);  

//11) expect.toHaveValue
const usernameInput = page.locator('#user-name');
await expect(usernameInput).toHaveValue(''); // Expecting the input to be empty    

//12) expect.toContainText
// const errorMessage = page.locator('[data-test="error"]');
// await expect(errorMessage).toContainText('Username is required'); // Expecting the error message to contain specific text   

//13) expect.toHaveValue(value)
const passwordInput = page.locator('#password');
await expect(passwordInput).toHaveValue(''); // Expecting the input to be empty
 


})