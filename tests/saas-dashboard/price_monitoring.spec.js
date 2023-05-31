const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    priceMonitor = saaSDashboard.getPriceMonitoringPage();
    addKeyword = saaSDashboard.getPriceMonitoringAddKeywordPage();
    keywordDetails = saaSDashboard.getPriceMonitoringKeywordDetailsPage();
});

test('No access to Price Monitoring when user unverified ( tags: @price-monitoring )', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToPriceMonitoringMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToPriceMonitoringMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate no keyword monitoring as Free User ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_PLAN_EMAIL'];
    const password = process.env[env+'_FREE_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate no keyword monitoring as Paid User ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate a keyword monitoring details as Free User ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_PLAN_EMAIL'];
    const password = process.env[env+'_FREE_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate a keyword monitoring details as Paid User ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate alerted product from keyword monitoring result ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_PLAN_EMAIL'];
    const password = process.env[env+'_FREE_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate a keyword monitoring details as Free User ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_PLAN_EMAIL'];
    const password = process.env[env+'_FREE_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate form import file price monitoring ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate download template file price monitoring ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import using invalid extention file ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import using invalid file size ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import using new keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import using similar keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import all failed keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import partial success keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import keyword when reach maximum daily quota limit( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate import keyword when reach maximum keyword limit ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate filter period price monitoring ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});

test('Validate filter marketplace price monitoring ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    // TO DO
});
