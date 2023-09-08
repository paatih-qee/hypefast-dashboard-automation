const {test, request, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {ChannelActiveCourierAPI} = require('../../utils/api/api-inventory/channel_active-courier');
const {StockMetricsAPI} = require("../../utils/api/api-inventory/stock_metrics");
let env = process.env.ENV;
let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    inventoryStockPage, apiContext, login, cookies, response, stockMetrics;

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

test('Validate unverified pop up is shown if user open Stok Inventori page on unverified account  ( tags: @melaka-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate unverified pop up is shown if user open Stok Inventori page on unverified account.txt
    */
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate empty state is shown, header values are 0 and Lihat Pergerakan Stok button disabled  ( tags: @melaka-usability-stock )', async ({page})=>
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

test('Validate show nama produk, variasi, penjualan sebulan terakhir, stok master and stok marketplace from Toko Offline + Tokopedia A + Shopee A + Tiktok A if user search exist nama produk that linked to Toko Offline + Tokopedia A + Shopee A + Tiktok A  ( tags: @melaka-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show same nama produk, variasi, stok master and stok marketplace from Tokopedia A + Shopee A + Tiktok A if user already connect to Tokopedia A and do connection to Shopee A then Tiktok A with its product have same sku with Tokopedia A.txt
        - testcase/melaka/stock-search/Validate show only 1 nama produk, variasi, penjualan sebulan terakhir and stok master if user search exist nama produk with exact name that only have 1 product.txt
        - testcase/melaka/stock-search/Validate show nama produk, variasi, penjualan sebulan terakhir, stok master and stok marketplace from Toko Offline + Tokopedia A + Shopee A + Tiktok A if user search exist nama produk that linked to Toko Offline + Tokopedia A + Shopee A + Tiktok A
    */
    const product_name = {name:'One Auto Grouped Single Smartphone Case', sku:'ONE-AUTO-GROUP-SINGLE-CASE'};
    const variation = {name:'One Auto Grouped Single Smartphone Case', sku: 'ONE-AUTO-GROUP-SINGLE-CASE'};
    const last_month_sold = {last_month:'0', last_sold:'-'};
    const master_stock = {stock:'100'};
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    cookies = await login.loginViaAPI(email, password);

    stockMetrics = new StockMetricsAPI(apiContext);
    response = await stockMetrics.getStockMetricsData(cookies);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateHeaderStockList(response);
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateVariation(variation);
    await inventoryStockPage.validateLastMonthSold(last_month_sold);
    await inventoryStockPage.validateMasterStock(master_stock);
    await inventoryStockPage.validateShopNameAndStock();
});

test('Validate pop up filter is closed and product list from Toko Offline, Tokopedia A are shown if already connect to Tokopedia A, Shopee A and Tiktok A and user select Tokopedia A on filter option then click Terapkan ( tags: @melaka-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate pop up filter is closed and product list from Toko Offline, Tokopedia A are shown if already connect to Tokopedia A, Shopee A and Tiktok A and user select Tokopedia A on filter option then click Terapkan
    */
    const product_name = {name:'One Auto Grouped Single Smartphone Case', sku:'ONE-AUTO-GROUP-SINGLE-CASE'};
    const variation = {name:'One Auto Grouped Single Smartphone Case', sku: 'ONE-AUTO-GROUP-SINGLE-CASE'};
    const last_month_sold = {last_month:'0', last_sold:'-'};
    const master_stock = {stock:'100'};
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.selectFilterShop('Adii Shop', 'SellerAPI-SaaS Staging');
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateVariation(variation);
    await inventoryStockPage.validateLastMonthSold(last_month_sold);
    await inventoryStockPage.validateMasterStock(master_stock);
    await inventoryStockPage.validateShopNameAndStock();
});

test('Validate Total stok keseluruhan is total quantity in Nama Produk ( tags: @melaka-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate Total produk is sum of all product variant and non variant from shops.txt
        - testcase/melaka/stock-management-list/Validate Total stok keseluruhan is total quantity from product and variant multiply with stocks.txt
        - testcase/melaka/stock-management-list/Validate Produk habis is total quantity of all product in Variasi column that have 0 Stok on product or variant.txt
        - testcase/melaka/stock-management-list/Validate Produk habis is total quantity of all product in Variasi column that have 0 Stok on product or variant.txt
    */

    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    cookies = await login.loginViaAPI(email, password);

    stockMetrics = new StockMetricsAPI(apiContext);
    response = await stockMetrics.getStockMetricsData(cookies);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateProductTotal(response);
    await inventoryStockPage.validateStockTotal(response);
    await inventoryStockPage.validateEmptyProduct(response);
    await inventoryStockPage.validateNearEmptyProduct(response);
});

test('Validate Menampilkan 10 per halaman, Menampilkan 20 per halaman, Menampilkan 50 per halaman and Menampilkan 100 per halaman ( tags: @melaka-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate Menampilkan 10 per halaman, Menampilkan 20 per halaman, Menampilkan 50 per halaman and Menampilkan 100 per halaman.txt
        - testcase/melaka/stock-management-list/Validate page number 1 and total produk between 1 - 10 if user click page 1 then refresh the page.txt
        - testcase/melaka/stock-management-list/Validate page number 1 and total produk between 1 - 20 if user click page 2 then refresh the page.txt
        - testcase/melaka/stock-management-list/Validate paging of left arrow is disabled and right arrow is enabled if user on first page.txt
        - testcase/melaka/stock-management-list/Validate paging of left arrow is disabled and right arrow is enabled if user on last page.txt
        - testcase/melaka/stock-management-list/Validate page number 3 is opened if user click pagination 3.txt
    */

    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateDisplayProductPerPage('50','1 - 50');
    await inventoryStockPage.selectCertainPage('1');
    await inventoryStockPage.validateDisplayProductPerPage('10','1 - 50');
    await inventoryStockPage.validateLeftArrowPageIsDisabled();
    await inventoryStockPage.validateRightArrowPageIsEnabled();
    await inventoryStockPage.changeDisplayProductPerPage('10');
    await inventoryStockPage.validateDisplayProductPerPage('10','1 - 10');
    await inventoryStockPage.selectCertainPage('2');
    await inventoryStockPage.validateDisplayProductPerPage('10','11 - 20');
    await inventoryStockPage.validateLeftArrowPageIsEnabled();
    await inventoryStockPage.validateRightArrowPageIsEnabled();
    await inventoryStockPage.refreshPage();
    await inventoryStockPage.validateDisplayProductPerPage('10','11 - 20');
    await inventoryStockPage.changeDisplayProductPerPage('20');
    await inventoryStockPage.validateDisplayProductPerPage('20','1 - 20');
    await inventoryStockPage.selectCertainPage('3');
    await inventoryStockPage.validateDisplayProductPerPage('20','41 - 60');
    await inventoryStockPage.validateLeftArrowPageIsEnabled();
    await inventoryStockPage.validateRightArrowPageIsEnabled();
    await inventoryStockPage.refreshPage();
    await inventoryStockPage.validateDisplayProductPerPage('20','41 - 60');
    await inventoryStockPage.changeDisplayProductPerPage('50');
    await inventoryStockPage.validateDisplayProductPerPage('50','1 - 50');
    await inventoryStockPage.selectCertainPage('4');
    await inventoryStockPage.validateDisplayProductPerPage('50','151 - 200');
    await inventoryStockPage.changeDisplayProductPerPage('100');
    await inventoryStockPage.validateDisplayProductPerPage('100','1 - 100');
    await inventoryStockPage.selectCertainPage('2');
    await inventoryStockPage.validateDisplayProductPerPage('100','101 - 200');
    await inventoryStockPage.validateLeftArrowPageIsEnabled();
    await inventoryStockPage.validateRightArrowPageIsEnabled();
    await inventoryStockPage.selectLastPage();
    await inventoryStockPage.validateLeftArrowPageIsEnabled();
    await inventoryStockPage.validateRightArrowPageIsDisabled();
});
