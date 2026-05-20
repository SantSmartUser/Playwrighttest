

// 1) pass- if the test caes pass no need to - No retry
// 2) Failed - Retry to failed 
//3) Failed - if the test case failed angain the pass some other issue we can call as - fleky test  (initally failed and aftre pass)
// run testpomtest


import {test , expcet } from '@playwright/test' ;
import { LoginPage } from '../pages/Login';

test('test' ,async({page })=> {

//login 
const login = new LoginPage(page) ;
await login.gotologinpage() ; 
await page.waitForTimeout(3000);
await login.login('rashit', 'Password@123')
await page.waitForTimeout(6000);
}) 