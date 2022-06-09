const {test} = require('@playwright/test');

const {LoginPage} = require('../../pages/marketing-dashboard/LoginPage.js')

test.only('Valid Login', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    await loginPage.visitLoginPage();
});
