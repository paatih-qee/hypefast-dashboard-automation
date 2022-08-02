const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    await loginPage.goToLoginPage();
});

test.skip('@saas - Valid Login as verified user SAAS Dashboard', async ({page})=>
{
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // cek avatar initial
});

test.skip('@saas - Valid Login as a unverified user SAAS Dashboard', async ({page})=>
{
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
});

test.skip('@saas - Failed login to SAAS Dashboard', async ({page})=>
{
    await loginPage.failedLoginWithEmptyData();
    await loginPage.failedLoginWithInvalidData();
    await loginPage.failedLoginWithInvalidPassword();
});

test.skip('@saas - Go to Register page from Login page', async ({page})=>
{
    await loginPage.goToRegisterFromLoginPage();
});

test.skip('@saas - Go to Forgot Password page from Login page', async ({page})=>
{
    await loginPage.goToForgotPasswordFromLoginPage();
});

test.skip('@saas - Go to Landing page from Login page', async ({page})=>
{
    await loginPage.goToHomeFromLoginPage();
});

test.skip('@saas - Go to Events page from Login page', async ({page})=>
{
    await loginPage.goToEventsPageFromLoginPage();
});

test.skip('@saas - Go to Learning Center page from Login page', async ({page})=>
{
    await loginPage.goToLearningPageFromLoginPage();
});
