const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard, loginPage, forgotPasswordPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    forgotPasswordPage = saaSDashboard.getForgotPasswordPage();
    await loginPage.goToLoginPage();
});

test('Invalid email to reset password ( tags: @melaka-reset-password @melaka-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-reset-password-parallel )', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
    await forgotPasswordPage.validateForgotPasswordForm();
});

test('Go to Landing page from Forgot Password page ( tags: @melaka-reset-password @melaka-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-reset-password-parallel )', async ({page})=>
{
    await forgotPasswordPage.goToHomeFromForgotPasswordPage();
});

// not handle notion link
// test.skip('Go to Events page from Forgot Password page ( tags: @melaka-forgot-password @melaka-parallel )', async ({page})=>
// {
//     await forgotPasswordPage.goToEventsPageFromForgotPasswordPage();
// });

// test.skip('Go to Learning Center page from Forgot Password page ( tags: @melaka-forgot-password @melaka-parallel )', async ({page})=>
// {
//     await forgotPasswordPage.goToLearningPageFromForgotPasswordPage();
// });