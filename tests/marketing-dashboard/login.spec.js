const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')

test('@marketing - Valid Login', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    await loginPage.LoginSucces();
});

test('@marketing - Negative Login Page leave all blank field', async ({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.checkErrorLoginPage(page);
});