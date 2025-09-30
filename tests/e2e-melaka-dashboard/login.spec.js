const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let env,saaSDashboard,loginPage,homePage, accountActivationPage

test.describe.configure({ mode: 'parallel' });

//@e2e-login-dekstop @e2e-login-smoke @e2e-login-sanity @e2e-login-mobile

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    env = process.env.ENV;
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    await loginPage.goToLoginPage();
});

test('Valid Login as verified user SAAS Dashboard (tags: @login1 @e2e-mobile @e2e-login @e2e-parallel @e2e-smoketest)', async ({page})=>
{
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_NAME']);
});

test('Valid Login as a unverified user SAAS Dashboard (tags: @e2e-mobile @e2e-login @e2e-parallel @e2e-smoketest)', async ({page})=>
{
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME']);
});

test('Relogin with different account SAAS Dashboard (tags: @login1 @e2e-mobile @e2e-login @e2e-parallel @e2e-smoketest)', async ({page})=>
{
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_NAME']);
    await homePage.clickKeluarMenu();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME']);
});

test('Failed login to SAAS Dashboard (tags: @e2e-mobile @e2e-login @e2e-parallel @e2e-smoketest)', async ({page})=>
{
    await loginPage.failedLoginWithEmptyData();
    await loginPage.failedLoginWithInvalidData();
    await loginPage.failedLoginWithInvalidPassword();
});

test('Go to Register page from Login page ( tags: @e2e-mobile @e2e-parallel @e2e-smoketest )', async ({page})=>
{
    await loginPage.goToRegisterFromLoginPage();
});

test('Go to Forgot Password page from Login page ( tags: @e2e-mobile @e2e-login @e2e-parallel @e2e-smoketest)', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
});

test('Go to Landing page from Login page ( tags: @e2e-mobile @e2e-login @e2e-parallel @e2e-smoketest)', async ({page})=>
{
    await loginPage.goToHomeFromLoginPage();
});

test('Relogin with different account SAAS Dashboard ( tags: @flacky-test-only @melaka-login @melaka-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-login-parallel)', async ({page})=>
{
    // Ini pernah ada kejadian di production bug terkait login session nyangkut
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_NAME']);
    await homePage.clickKeluarMenu();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME']);
});

//test('Unverified user login and redirect to Account Activation Page ( tags: )', async({page}) =>
 //{
    //const user = {email: "unverified@mail.com", password: "Testingdev123!"};
    //await loginPage.loginWithCertainAccountToSaaSDashboard(user.email, user.password);
    //await accountActivationPage.validateAccountActivationPage(user.email);
//});

//test('Verified sub account login and redirect to Main Dashboard ( tags: )', async({page}) => {
    //const user = {email: "unverified@mail.com", password: "Testingdev123!"};
    //await loginPage.loginWithCertainAccountToSaaSDashboard(user.email, user.password);
    //await homePage.verifySuccessLogin();
//})

// not handle notion link

// test.skip('Go to Events page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
// {
//     await loginPage.goToEventsPageFromLoginPage();
// });

// test.skip('Go to Learning Center page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
// {
//     await loginPage.goToLearningPageFromLoginPage();
// });
