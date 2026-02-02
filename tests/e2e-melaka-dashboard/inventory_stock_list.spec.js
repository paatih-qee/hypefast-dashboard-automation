const {test, request, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {ChannelActiveCourierAPI} = require('../../utils/api/api-inventory/channel_active-courier');
const {StockMetricsAPI} = require("../../utils/api/api-inventory/stock_metrics");
let env = process.env.ENV;
let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    inventoryStockPage, apiContext, login, cookies, response, stockMetrics;

// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
// serial
// dekstop only
// @e2e_inventory_stock_list_dekstop_staging_smoke_serial

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    registerPage = saasDashboard.getRegisterPage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockMapping = saasDashboard.getManagementInventoryStockMapping();
    managementInventoryChannelAndStockAllocationPage = saasDashboard.getManagementInventoryChannelAndStockAllocation();
    inventoryStockPage = saasDashboard.getInventoryStockPage();
});

test('Validate empty state is shown, header values are 0 and Lihat Pergerakan Stok button disabled  ( tags: @e2e_inventory_stock_list_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate empty state is shown, header values are 0 and Lihat Pergerakan Stok button disabled if user open Stok Inventori page on account connect to any all shops but still no products.txt
    */
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateStockBreadcrumb();
    await inventoryStockPage.validateProductTotal('0');
    await inventoryStockPage.validateStockTotal('0');
    await inventoryStockPage.validateEmptyProduct('0');
    await inventoryStockPage.validateNearEmptyProduct('0');
    await inventoryStockPage.validateLihatPergerakanStok('disabled');
    await inventoryStockPage.validateEmptyStockList();
});

test('Validate Nama Produk, Variasi, Penjualan Sebulan Terakhir, Stok Master and Stok Marketplace able sorted ascending and descending ( tags: )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate Nama Produk, Variasi, Penjualan Sebulan Terakhir, Stok Master and Stok Marketplace able sorted ascending and descending.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.sortProductName();
    await inventoryStockPage.validateSortProductNameDescending();
    await inventoryStockPage.sortProductName();
    await inventoryStockPage.validateSortProductNameAscending();
    await inventoryStockPage.sortLastSalesMonth();
    await inventoryStockPage.validateSortLastSalesMonthDescending();
    await inventoryStockPage.sortLastSalesMonth();
    await inventoryStockPage.validateSortLastSalesMonthAscending();
    await inventoryStockPage.sortMaster();
    await inventoryStockPage.validateSortMasterStockDescending();
    await inventoryStockPage.sortMaster();
    await inventoryStockPage.validateSortMasterStockAscending();
});

