const {test} = require('@playwright/test');

const {MarketingDashboard} = require('../../pages/marketing-dashboard/MarketingDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    marketingDashboard = new MarketingDashboard(page);
    loginPage = marketingDashboard.getLoginPage();
});

test('@marketing @nonTransaction - Valid Login', async ({page})=>
{
    await loginPage.LoginSucces();
});

test('@marketing @nonTransaction - Negative Login Page leave all blank field', async ({page})=>
{
    await loginPage.checkErrorLoginPage(page);
});
