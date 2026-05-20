exports.HomePage = class HomePage {

    constructor(page) {
    this.page = page;
    this.sjsdButton = page.locator("//div[@class='rightpanel']//*[text()='Social Justice and Special Assistance Department']");
    this.notification = page.locator("//button[@class='swal2-close']");
    this.englishtab = page.locator('//*[@id="root"]/div[2]/header/div[2]/div/div/div[2]/form/input[2]');
    this.applicationinfo = page.locator("//*[text()=('Applicant Info')]");
    this.personaldetails = page.locator("//a[text()=('Personal Details')]");
  }

  async openDepartment() {
    await this.sjsdButton.click();
    //this.page.waitfortimeout(2000);
    await this.notification.click();
    await this.englishtab.click();
    await this.applicationinfo.click();
    await this.personaldetails.click();
     

  }
};