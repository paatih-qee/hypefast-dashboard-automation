const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    forgotPasswordPage = saaSDashboard.getForgotPasswordPage();
    await loginPage.goToLoginPage();
});

test.skip('@saas - Invalid email to reset password', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
    await forgotPWPage.validateForgotPasswordForm();
});