const {test} = require('@playwright/test');
const {SODashboard} = require('../../pages/so-dashboard/SODashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    soDashboard = new SODashboard(page);
    loginPage = soDashboard.getLoginPage();
});

test('@so - Valid Login as a super admin SO Dashboard', async ({page})=>
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
});

test('@so - Valid Login as a brand admin SO Dashboard', async ({page})=>
{
    await loginPage.LoginBrandAdminSuccesSoDashboard();
});

test('@so - Negative SO Dashboard Login Page', async ({page})=>
{
    await loginPage.verifyErrorLoginPage();
});
