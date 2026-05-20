import {test , expcet } from '@playwright/test' ;
import { LoginPage } from '../pages/Login';
import { HomePage } from '../pages/Home';
//import { ApplicantDeatilsPage } from '../pages/ApplicantDetails';

test('test' ,async({page })=> {

//login 
const login = new LoginPage(page) ;
await login.gotologinpage() ; 
await page.waitForTimeout(3000);
await login.login('Rushi005', 'Password@123')
//await page.waitForTimeout(6000);


//Home 
const home = new HomePage(page);
await home.openDepartment();
await page.waitForTimeout(10000);
//await page.waitForTimeout(5000);

//applicant personal info 

const ApplicantPage = new ApplicantDetailsPage(page);
await ApplicantPage.applicantInfo();
await ApplicantPage.selectMaritalStatus('Unmarried');




})