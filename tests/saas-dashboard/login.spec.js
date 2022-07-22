const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getRegisterPage();
    await loginPage.goToLoginPage();
});

test.skip('@saas - Valid Login as verified user SAAS Dashboard', async ({page})=>
{
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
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
    await registerPage.goToRegisterFromLoginPage();
});

test.skip('@saas - Go to Forgot Password page from Login page', async ({page})=>
{
    await registerPage.goToForgotPasswordFromLoginPage();
});

test.skip('@saas - Go to Landing page from Login page', async ({page})=>
{
    await registerPage.goToHomeFromLoginPage();
});

test.skip('@saas - Go to Events page from Login page', async ({page})=>
{
    await registerPage.goToEventsPageFromLoginPage();
});

test.skip('@saas - Go to Learning Center page from Login page', async ({page})=>
{
    await registerPage.goToLearningPageFromLoginPage();
});
