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

test('[Deprecated] Validate unverified pop up is shown if user open Stok Inventori page on unverified account  ( tags: @melaka-usability-stock )', async ({page})=>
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

test('Validate show nama produk, variasi, penjualan sebulan terakhir, stok master and stok marketplace from Toko Offline + Tokopedia A + Shopee A + Tiktok A if user search exist nama produk that linked to Toko Offline + Tokopedia A + Shopee A + Tiktok A  ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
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
    // await inventoryStockPage.validateHeaderStockList(response);
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateVariation(variation);
    await inventoryStockPage.validateLastMonthSold(last_month_sold);
    await inventoryStockPage.validateMasterStock(master_stock);
    await inventoryStockPage.validateOtherStokMarketplace();
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
    await inventoryStockPage.validateStokMarketplaceTiktok('hypetest50');
    await inventoryStockPage.validateStokMarketplaceTokopedia('SellerAPI-SaaS Staging');
});

test('Validate pop up filter is closed and product list from Toko Offline, Tokopedia A are shown if already connect to Tokopedia A, Shopee A and Tiktok A and user select Tokopedia A on filter option then click Terapkan ( tags: @e2e_inventory_stock_list_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock )', async ({page})=>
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
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTokopedia('SellerAPI-SaaS Staging');
});

test('Validate Total stok keseluruhan is total quantity in Nama Produk ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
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

// flaky test
test('Validate Menampilkan 10 per halaman, Menampilkan 20 per halaman, Menampilkan 50 per halaman and Menampilkan 100 per halaman ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=>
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

test('Validate master product from Toko Offline if user create product from Melaka and without variant ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Toko Offline if user create product from Melaka and without variant.txt
        - testcase/melaka/stock-search/Validate show nama produk, variasi, penjualan sebulan terakhir, stok master and stok marketplace from Toko Offline if user search exist nama produk that linked to Toko Offline only.txt
        - testcase/melaka/stock-search/Validate show nama produk, variasi, penjualan sebulan terakhir, stok master and stok marketplace from Toko Offline if user search exist sku code that linked to Toko Offline only.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name = {name:'Auto Tempat Sampah Kaleng', sku:'AUT-Z-34533'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.searchExactSkuName(product_name.sku);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
});

test('Validate master product from Toko Offline if user create product from Melaka and with variant ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Toko Offline if user create product from Melaka and with variant.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product = {name:'Auto Case Smartphone Grouped Good Condition', sku:'AUT-Z-44641'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactSkuName(product.sku);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
});

test('Validate master product from Tokopedia A if user already connect to Tokopedia A without variant and with sku same with existing master product ( tags: @e2e_inventory_stock_list_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Tokopedia A if user already connect to Tokopedia A without variant and without sku.txt
        - testcase/melaka/stock-management-list/Validate master product from Tokopedia A if user already connect to Tokopedia A without variant and with sku same with existing master product.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name = {name:'Auto Ban 016623', sku:'AUT-Z-48123'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTokopedia('SellerAPI-SaaS Staging');
});

test('Validate master product from Tokopedia A if user already connect to Tokopedia A without variant and with sku different with existing master product ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Tokopedia A if user already connect to Tokopedia A without variant and with sku different with existing master product.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name1 = {name:'Auto Stok Tokopedia 01', sku:'AUT-Z-99275'};
    const product_name2 = {name:'Auto Stok Tokopedia 01', sku:'AUT-Z-324312'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun', 'Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTokopedia('SellerAPI-SaaS Staging');
});

test('Validate master product from Shopee A if user already connect to Shopee A without variant and with sku same with existing master product ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Shopee A if user already connect to Shopee A without variant and without sku.txt
        - testcase/melaka/stock-management-list/Validate master product from Shopee A if user already connect to Shopee A without variant and with sku same with existing master product.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name = {name:'Auto Shopee Single No Varian', sku:'OTOTEST05'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
});

test('Validate master product from Shopee A if user already connect to Shopee A without variant and with sku different with existing master product ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Shopee A if user already connect to Shopee A without variant and with sku different with existing master product.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name1 = {name:'Auto Stok Shopee 01', sku:'AUT-Z-11644'};
    const product_name2 = {name:'Auto Stok Shopee 01', sku:'AUT-Z-11622'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun', 'Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTokopedia('Adii Shop');
});

test('Validate master product from Tiktok A if user already connect to Tiktok A without variant and with sku same with existing master product ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Tiktok A if user already connect to Tiktok A without variant and without sku.txt
        - testcase/melaka/stock-management-list/Validate master product from Tiktok A if user already connect to Tiktok A without variant and with sku same with existing master product.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name = {name:'Auto botol minum plastik tiktok A', sku:'SKU-TIKTOK-A'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTiktok('hypetest50');
});

test('Validate master product from Tiktok A if user already connect to Tiktok A without variant and with sku different with existing master product ( tags: @e2e_inventory_stock_list_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Tiktok A if user already connect to Tiktok A without variant and with sku different with existing master product.txt
    */
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name1 = {name:'Auto Stok Tiktok Botol 01', sku:'AUT-Z-83526'};
    const product_name2 = {name:'Auto Stok Tiktok Botol 01', sku:'AUT-Z-83345'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun', 'Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTokopedia('hypetest50');
});

test('Validate show same nama produk, variasi, stok master and stok marketplace from Shopee A and B if user already connect to Shopee A and do connection to Shopee B with its product have same sku with Shopee A ( tags: @isl12 @e2e_inventory_stock_list_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show same nama produk, variasi, stok master and stok marketplace from Shopee A and B if user already connect to Shopee A and do connection to Shopee B with its product have same sku with Shopee A.txt
    */
    const email = process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'];
    const password = process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD'];
    const product_name1 = {name:'Auto Botol Hype11 Hype19', sku:'auto-botol-hype11-hype19'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko multia');
    await inventoryStockPage.validateStokMarketplaceShopee('Hype 11', 'Hype 19');
});

test('Validate show same nama produk, variasi, stok master and stok marketplace from Tiktok A and B if user already connect to Tiktok A and do connection to Tiktok B with its product have same sku with Tiktok A ( tags: @melaka-usability-stock @nightly-usability-stock@smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show same nama produk, variasi, stok master and stok marketplace from Tiktok A and B if user already connect to Tiktok A and do connection to Tiktok B with its product have same sku with Tiktok A.txt
    */
    const email = process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'];
    const password = process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD'];
    const product_name1 = {name:'Auto Botol Minum Tiktok A and B', sku:'SKU-TIKTOK-AB'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko multia');
    await inventoryStockPage.validateStokMarketplaceTiktok('Hype 19', 'hyperonica');
});

test('Validate master product from Melaka Market if user already connect to Melaka Market without variant and with sku same with existing master product ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Melaka Market if user already connect to Melaka Market without variant and without sku.txt
        - testcase/melaka/stock-management-list/Validate master product from Melaka Market if user already connect to Melaka Market without variant and with sku same with existing master product.txt
    */
    const email = process.env[env+'_SAAS_RESELLER_A_EMAIL'];
    const password = process.env[env+'_SAAS_RESELLER_A_PASSWORD'];
    const product_name = {name:'[36] BIB IVY', sku:'[36-Z-09990'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTiktok('Bohopanna');
});

test('Validate master product from Melaka Market if user already connect to Melaka Market without variant and with sku different with existing master product ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate master product from Melaka Market if user already connect to Melaka Market without variant and with sku different with existing master product.txt
        - testcase/melaka/stock-search/Validate show nama produk, variasi, penjualan sebulan terakhir, stok master and stok marketplace from Toko Offline + Melaka Market A if user search exist nama produk that linked to Melaka Market A.txt
    */
    const email = process.env[env+'_SAAS_RESELLER_A_EMAIL'];
    const password = process.env[env+'_SAAS_RESELLER_A_PASSWORD'];
    const product_name1 = {name:'Auto Stok Reseller 01', sku:'AUT-Z-85554'};
    const product_name2 = {name:'Auto Stok Reseller 01', sku:'AUT-Z-85323'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun', 'Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTiktok('Bohopanna');
});

test('Validate Nama Produk, Variasi, Penjualan Sebulan Terakhir, Stok Master and Stok Marketplace able sorted ascending and descending ( tags: @e2e_inventory_stock_list_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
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

test('Validate Nama Produk, Penjualan Sebulan Terakhir and Stok Master able sorted ascending and descending with implement search before ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=>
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
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateVariation(variation);
    await inventoryStockPage.validateLastMonthSold(last_month_sold);
    await inventoryStockPage.validateMasterStock(master_stock);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
    await inventoryStockPage.validateStokMarketplaceTiktok('hypetest50');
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

test('Validate Nama Produk, Penjualan Sebulan Terakhir and Stok Master able sorted ascending and descending with implement search and filter before ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=>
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
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
    await inventoryStockPage.validateStokMarketplaceTiktok('hypetest50');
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

// flaky test
test('Validate show all problematic stock only of variant & non-variant with sort Nama Produk ascending and Lihat Stok Produk Bermasalah become disabled and there is Stok Bermasalah filter is shown if user click Lihat Stok Produk Bermasalah and previous sort is Nama Produk ascending ( tags: @melaka-usability-stock @nightly-usability-stock)', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show all problematic stock only of variant & non-variant with sort Nama Produk ascending and Lihat Stok Produk Bermasalah become disabled and there is Stok Bermasalah filter is shown if user click Lihat Stok Produk Bermasalah and previous sort is Nama Produk ascending
    */
    const product_name = {name: 'Auto basic stock 02', sku: 'absp02'};
    const variation = {name: 'Auto basic stock 02', sku: 'absp02'};
    const last_month_sold = {last_month: '0', last_sold: '-'};
    const master_stock = {stock: '336'};
    const product_name1 = {name: '300801 botol minum plastik', sku: '300-Z-33627'};
    const variation1 = {name: 'Hitam-Medium', sku: '300-H-15471'};
    const last_month_sold1 = {last_month: '0', last_sold: '-'};
    const master_stock1 = {stock: '24'};
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateProblematicStockBanner();
    await inventoryStockPage.clickProblematicStockButton();
    await inventoryStockPage.validateProblematicStockFilter();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProblematicStockLabel();
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateVariation(variation);
    await inventoryStockPage.validateLastMonthSold(last_month_sold);
    await inventoryStockPage.validateMasterStock(master_stock);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
    await inventoryStockPage.validateStokMarketplaceTokopedia('SellerAPI-SaaS Staging');
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateProblematicStockLabel();
    await inventoryStockPage.validateProductName(product_name1);
    await inventoryStockPage.validateVariation(variation1);
    await inventoryStockPage.validateLastMonthSold(last_month_sold1);
    await inventoryStockPage.validateMasterStock(master_stock1);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun', 'Toko Akun');
    await inventoryStockPage.validateStokMarketplaceTokopedia('SellerAPI-SaaS Staging', 'SellerAPI-SaaS Staging');
});

test('Validate show all stock & all problematic stock of variant & non-variant with sort Nama Produk ascending and Lihat Stok Produk Bermasalah become enabled if user click x on Stock Bermasalah filter and previous sort is Nama Produk ascending( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show all stock & all problematic stock of variant & non-variant with sort Nama Produk ascending and Lihat Stok Produk Bermasalah become enabled if user click x on Stock Bermasalah filter and previous sort is Nama Produk ascending
    */
    const product_name = {name:'One Auto Grouped Single Smartphone Case', sku:'ONE-AUTO-GROUP-SINGLE-CASE'};
    const variation = {name:'One Auto Grouped Single Smartphone Case', sku: 'ONE-AUTO-GROUP-SINGLE-CASE'};
    const last_month_sold = {last_month:'0', last_sold:'-'};
    const master_stock = {stock:'100'};
    const product_name1 = {name: '300801 botol minum plastik', sku: '300-Z-33627'};
    const variation1 = {name: 'Hitam-Medium', sku: '300-H-15471'};
    const last_month_sold1 = {last_month: '0', last_sold: '-'};
    const master_stock1 = {stock: '24'};
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateProblematicStockBanner();
    await inventoryStockPage.clickProblematicStockButton();
    await inventoryStockPage.validateProblematicStockFilter();
    await inventoryStockPage.clickProblematicStockFilter();
    await inventoryStockPage.validateProblematicStockFilterNotExist();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateVariation(variation);
    await inventoryStockPage.validateLastMonthSold(last_month_sold);
    await inventoryStockPage.validateMasterStock(master_stock);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
    await inventoryStockPage.validateStokMarketplaceTokopedia('hypetest50');
    await inventoryStockPage.searchExactProductName(product_name1);
    await inventoryStockPage.validateProblematicStockLabel();
    await inventoryStockPage.validateProductName(product_name1);
    await inventoryStockPage.validateVariation(variation1);
    await inventoryStockPage.validateLastMonthSold(last_month_sold1);
    await inventoryStockPage.validateMasterStock(master_stock1);
    //await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('Adii Shop');
});

test('Validate show all problematic stock only of variant & non-variant with sort Penjualan Sebulan Terakhir ascending and Lihat Stok Produk Bermasalah become disabled and there is Stok Bermasalah filter is shown if user click Lihat Stok Produk Bermasalah and previous sort is Penjualan Sebulan Terakhir ascending ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show all problematic stock only of variant & non-variant with sort Penjualan Sebulan Terakhir ascending and Lihat Stok Produk Bermasalah become disabled and there is Stok Bermasalah filter is shown if user click Lihat Stok Produk Bermasalah and previous sort is Penjualan Sebulan Terakhir ascending.txt
    */
    const product_name = {name:'300801 botol minum plastik updated', sku:'300-Z-89342'};
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateProblematicStockBanner();
    await inventoryStockPage.clickProblematicStockButton();
    await inventoryStockPage.validateProblematicStockFilter();
    await inventoryStockPage.sortLastSalesMonth();
    await inventoryStockPage.validateSortLastSalesMonthDescending();
    await inventoryStockPage.sortLastSalesMonth();
    await inventoryStockPage.validateSortLastSalesMonthAscending();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('SellerAPI-SaaS Staging');
});

test('Validate show all problematic stock only of variant & non-variant with sort Stok Master ascending and Lihat Stok Produk Bermasalah become disabled and there is Stok Bermasalah filter is shown if user click Lihat Stok Produk Bermasalah and previous sort is Stok Master ascending ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate show all problematic stock only of variant & non-variant with sort Stok Master ascending and Lihat Stok Produk Bermasalah become disabled and there is Stok Bermasalah filter is shown if user click Lihat Stok Produk Bermasalah and previous sort is Stok Master ascending.txt
    */
    const product_name = {name:'300801 botol minum plastik updated', sku:'300-Z-89342'};
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateProblematicStockBanner();
    await inventoryStockPage.clickProblematicStockButton();
    await inventoryStockPage.validateProblematicStockFilter();
    await inventoryStockPage.sortMaster()
    await inventoryStockPage.validateSortMasterStockDescending()
    await inventoryStockPage.sortMaster()
    await inventoryStockPage.validateSortMasterStockAscending()
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.validateProductName(product_name);
    await inventoryStockPage.validateStokMarketplaceOffline('Toko Akun');
    await inventoryStockPage.validateStokMarketplaceShopee('SellerAPI-SaaS Staging');
});

test('Icon of sinkronisasi stok is moving with icon and button sinkronisasi stok become disabled if sync in progress running ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Icon of sinkronisasi stok is moving with icon and button sinkronisasi stok become disabled if sync in progress running
    */
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateProductSyncEnabled();
    await inventoryStockPage.clickProductSync();
    await inventoryStockPage.hoverProductSync();
    await inventoryStockPage.validateProductSyncTooltip();
    await inventoryStockPage.validateProductSyncDisabled();
});

test('When user access Stok Inventory page from mobile web then user see blanket and see main dashboard page after click Kembali ke Beranda ( tags: @melaka-usability-stock @melaka-mobile-smoke-test-parallel)', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/When user access Stok Inventory page from mobile web then user see blanket and see main dashboard page after click Kembali ke Beranda
    */
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.validateShowPopupBlanket();
    await inventoryStockPage.clickPopupBlanketButton();
});
