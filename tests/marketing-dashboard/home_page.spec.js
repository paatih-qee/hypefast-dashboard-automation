const {test} = require('@playwright/test');

const {LoginPage} = require('/Users/hypefast/hypefast-dashboard-automation/pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('/Users/hypefast/hypefast-dashboard-automation/pages/marketing-dashboard/HomePage.js')

test.only('Check login Page', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.visitLoginPage();
    await homePage.HomePageCheck();
});
