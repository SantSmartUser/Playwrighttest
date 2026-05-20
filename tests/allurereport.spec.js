const { exit } = require("process");

/*Allure report : 
---------------------
- npm i -D @playwright/test allure-playwright  > insatllation allure "allure-playwright" module 
- npm install -g allure-commandline --save-dev  > insalling allure commandline  
- run the file first like > npx playwright test tests/reportes.spec.js 
- allure generate my-allure-results -o allure-report --clean
- allure open allure-report
  

Make sure you have the allure-playwright package installed:
npm install --save-dev allure-playwright
To generate the report:
allure generate allure-results -o allure-report --clean
To view the report:
allure open allure-report
*/