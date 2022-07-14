const {test} = require('@playwright/test');
const { SalesDashboardPage } = require('../../pages/so-dashboard/SalesDashboardPage');
const {SODashboard} = require('../../pages/so-dashboard/SODashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    soDashboard = new SODashboard(page);
    loginPage = soDashboard.getLoginPage();
    salesDashboardPage = soDashboard.getSalesDashboardPage();
    settingPage = soDashboard.getSettingPage();
});

test('@so - Search user based on fullname', async ({page})=> 
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.SearchUserByName();
});

test('@so - Filter user based on roles', async ({page})=> 
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.FilterUserByRole();
});

test('@so - Search based on fullname and Filter user based on roles', async ({page})=> 
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.SearchAndFilterUser();
});
