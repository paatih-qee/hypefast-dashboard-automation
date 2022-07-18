const {test} = require('@playwright/test');
const {SODashboard} = require('../../pages/so-dashboard/SODashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    soDashboard = new SODashboard(page);
    loginPage = soDashboard.getLoginPage();
    salesDashboardPage = soDashboard.getSalesDashboardPage();
    settingPage = soDashboard.getSettingPage();
    haistarAPIkeyPage = soDashboard.getSetting_HaistarPage();
});

test('@so - View list haistar API key', async ({page})=>
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.OpenSettingMenu('Haistar APIKey');
    await haistarAPIkeyPage.viewHaistarAPIkey();
});
