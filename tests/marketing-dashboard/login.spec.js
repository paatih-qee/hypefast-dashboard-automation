const {test} = require('@playwright/test');

const {LoginPage} = require('/Users/hypefast/hypefast-dashboard-automation/pages/marketing-dashboard/LoginPage.js')

test.only('Valid Login', async ({page})=> 
{
    const loginPage = new LoginPage(page);
    await loginPage.visitLoginPage();
});
