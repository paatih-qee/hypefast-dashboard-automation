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
    parameterPage = soDashboard.getSetting_ParameterPage();
});

test('@so - view parameter management pages', async ({page})=>
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.goToMenu('Parameter Management');
    await parameterPage.viewParameterManagement();
});