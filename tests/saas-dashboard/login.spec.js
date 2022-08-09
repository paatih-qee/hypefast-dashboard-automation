const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const verified_account_data = {name:'Verified Account Name', phone:'+6281281337720', email:'verified@mail.com'};
const unverified_account_data = {name:'Unverified Account Name', phone:'+6281281337728', email:'unverified@mail.com'};

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    await loginPage.goToLoginPage();
});

test.skip('@saas - Valid Login as verified user SAAS Dashboard', async ({page})=>
{
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(verified_account_data.name);
});

test.skip('@saas - Valid Login as a unverified user SAAS Dashboard', async ({page})=>
{
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.verifyAvatar(unverified_account_data.name);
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
