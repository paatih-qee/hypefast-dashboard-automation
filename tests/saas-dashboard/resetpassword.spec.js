const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');

// test data
const email = 'test_autoku@email.com'
const password = 'qwe' + (Math.floor(Math.random()*900) + 100);

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    forgotPasswordPage = saaSDashboard.getForgotPasswordPage();
    resetPasswordPage = saaSDashboard.getResetPasswordPage();
    mailtrapePage = saaSDashboard.getMailtrapPage();
    await loginPage.goToLoginPage();
});

test.skip('@saas - Failed Reset Password with Invalid Password', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
    await forgotPasswordPage.inputEmailToResetPassword(email);
    await mailtrapePage.resetPassword(email);
    await resetPasswordPage.inputEmptyPassword();
    await resetPasswordPage.inputInvalidPasswordFormat();
    await resetPasswordPage.inputUnmatchPassword();
});

test.skip('@saas - Reset Password with Valid Password', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
    await forgotPasswordPage.inputEmailToResetPassword(email);
    await mailtrapePage.resetPassword(email);
    await resetPasswordPage.inputValidPassword(password);
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
});