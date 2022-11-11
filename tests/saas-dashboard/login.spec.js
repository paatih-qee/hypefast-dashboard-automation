const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const verified_account = {name:'Login Test Verified', phone:'+6281288769954', email:'loginverified@mail.com', password:'Testingdev123!'};
const unverified_account = {name:'Login Test Unverified', phone:'+6281299768854', email:'loginunverified@mail.com', password:'Testingdev123!'};

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    await loginPage.goToLoginPage();
});

test('Valid Login as verified user SAAS Dashboard ( tags: @melaka-login @melaka-parallel @pr-check)', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.verifyAvatar(verified_account.name);
});

test('Valid Login as a unverified user SAAS Dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.verifyAvatar(unverified_account.name);
});

test('Relogin with different account SAAS Dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.verifyAvatar(verified_account.name);
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.verifyAvatar(unverified_account.name);
});

test('Failed login to SAAS Dashboard ( tags: @melaka-login @melaka-parallel )', async ({page})=>
{
    await loginPage.failedLoginWithEmptyData();
    await loginPage.failedLoginWithInvalidData();
    await loginPage.failedLoginWithInvalidPassword();
});

test('Go to Register page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
{
    await loginPage.goToRegisterFromLoginPage();
});

test('Go to Forgot Password page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
});

test('Go to Landing page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
{
    await loginPage.goToHomeFromLoginPage();
});

// not handle notion link

// test.skip('Go to Events page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
// {
//     await loginPage.goToEventsPageFromLoginPage();
// });

// test.skip('Go to Learning Center page from Login page ( tags: @melaka-login @melaka-parallel )', async ({page})=>
// {
//     await loginPage.goToLearningPageFromLoginPage();
// });
