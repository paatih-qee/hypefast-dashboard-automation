const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard,loginPage, forgotPasswordPage, resetPasswordPage, mailtrapPage

// test data
const email = 'test_autoku@email.com'
const password = 'QWER' + (Math.floor(Math.random()*9000) + 1000);

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    forgotPasswordPage = saaSDashboard.getForgotPasswordPage();
    resetPasswordPage = saaSDashboard.getResetPasswordPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    await loginPage.goToLoginPage();
});

test('Failed Reset Password with Invalid Password ( tags: @melaka-reset-password @melaka-parallel @melaka-regression-reset-password-parallel @smoke-test-melaka-accounts-parallel)', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
    await forgotPasswordPage.inputEmailToResetPassword(email);
    await mailtrapPage.resetPassword(email);
    await resetPasswordPage.validateResetPasswordForm();
});

test('Reset Password with Valid Password ( tags: @melaka-reset-password @melaka-parallel @melaka-regression-serial @melaka-smoke-test-serial-onb )', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
    await forgotPasswordPage.inputEmailToResetPassword(email);
    await mailtrapPage.resetPassword(email);
    await resetPasswordPage.inputValidPassword(password);
});