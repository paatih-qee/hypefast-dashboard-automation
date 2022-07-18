const {test} = require('@playwright/test');
const {SODashboard} = require('../../pages/so-dashboard/SODashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    soDashboard = new SODashboard(page);
    loginPage = soDashboard.getLoginPage();
    salesDashboardPage = soDashboard.getSalesDashboardPage();
    settingPage = soDashboard.getSettingPage();
    channelPage = soDashboard.getSetting_ChannelPage();
});

test('@so - View list channel', async ({page})=>
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.OpenSettingMenu('Channel');
    await channelPage.viewChannel();
});

test('@so - Edit channel type', async ({page})=>
{
    await loginPage.LoginSuperAdminSuccesSoDashboard();
    await salesDashboardPage.OpenSettingMenu();
    await settingPage.OpenSettingMenu('Channel');
    await channelPage.EditChannelType();
});
