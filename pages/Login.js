exports.LoginPage = class LoginPage {

constructor (page){
this.page = page;
this.userInput = '#UserName' ;
this.passwordInput = '#Password';
this.cpatcha ='input.form-control.captchatxt:visible ';
this.loginbutton = 'button', { name: /Login/i }  ;

}

async gotologinpage(){
await this.page.goto ('https://testhms.mahaitgov.in/');

}
async login (username, password){
await this.page.locator(this.userInput).click();
await this.page.locator(this.userInput).fill(username);
await this.page.locator(this.passwordInput).click();
await this.page.locator(this.passwordInput).fill(password);

await this.page.locator(this.cpatcha).click();
await this.page.waitForTimeout(15000); 
await this.page.locator(this.loginbutton).click();
await this.page.waitForTimeout(4000);

}



}

