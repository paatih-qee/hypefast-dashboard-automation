const {test} = require('@playwright/test');

const {SoDashboardLoginPage} = require('../../pages/so-dashboard/LoginPage.js')

test('@so - Valid Login as a super admin SO Dashboard', async ({page})=> 
{
    const so_dashboard_login_page = new SoDashboardLoginPage(page);
    await so_dashboard_login_page.LoginSuperAdminSuccesSoDashboard();
});

test('@so - Valid Login as a brand admin SO Dashboard', async ({page})=> 
{
    const so_dashboard_login_page = new SoDashboardLoginPage(page);
    await so_dashboard_login_page.LoginBrandAdminSuccesSoDashboard();
});

test('@so - Negative SO Dashboard Login Page', async ({page})=> 
{
    const so_dashboard_login_page = new SoDashboardLoginPage(page);
    await so_dashboard_login_page.verifyErrorLoginPage();
});