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
    categoryPage = soDashboard.getSetting_CategoryPage();
});

test('@so - View, Add, Edit and Delete Master Category', async ({page})=>
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.goToMenu('Master Category');
    await categoryPage.viewMasterCategory();
    await categoryPage.addNewCategory();
    await categoryPage.editCategory();
    await categoryPage.deleteCategory();
});