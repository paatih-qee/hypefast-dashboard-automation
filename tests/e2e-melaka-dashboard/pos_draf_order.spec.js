const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {OrderAPI} = require('../../utils/api/api-marketing-promotion/order_list');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, apiContext3, login3, order
let saaSDashboard, loginPage, homePage, pointOfSalesProductListpage, registerPage, editProfilePage, mailtrapPage, myOrderPage, env

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    pointOfSalesProductListpage = saaSDashboard.getPointOfSalesProductListPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    env = process.env.ENV;
});

test('Validate cashier save draft order with valid order name and notes and open draft until submit ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order without order notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order without order name and notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with INVALID order name and notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with existing order name & order notes ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with and valid value and re-save again with updated value ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order with valid order name and notes and open draft to cancel order ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier withour draft order ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});

test('Validate cashier save draft order and close cashier ( tags: @pos-draft)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
    // TODO
});
