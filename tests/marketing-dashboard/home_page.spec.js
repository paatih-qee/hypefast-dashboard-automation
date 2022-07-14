const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')
const {HomePage} = require('../../pages/marketing-dashboard/HomePage.js')

test('@marketing @nonTransaction - Check Home Page', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.LoginSucces();
    await homePage.HomePageCheck();
});
