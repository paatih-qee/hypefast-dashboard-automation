const {test} = require('@playwright/test');

const {SoDashboardLoginPage} = require('../../pages/so-dashboard/LoginPage.js')

test.only('Valid login as a admin SO dasbhboard', async ({page})=> 
{
    const sodashboardloginpage = new SoDashboardLoginPage(page);
    await sodashboardloginpage.SoDashboardLoginSucces();
});

// test.only('Negative Login Page leave all blank field', async ({page})=>
// {
//     const loginPage = new SoDashboardLoginPage(page);
//     await loginPage.checkErrorLoginPage(page);
// });