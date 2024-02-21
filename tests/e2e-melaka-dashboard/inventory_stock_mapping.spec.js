const {test, request, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let env = process.env.ENV;
let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    inventoryStockPage, inventoryStockMappingPage;

// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
// serial
// dekstop only
// @e2e_inventory_stock_mapping_dekstop_staging_smoke_serial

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
    inventoryStockMappingPage = saasDashboard.getInventoryStockMappingPage();
});

// flaky test
test('Master product without variant available to Toko Offline only, validate unable stock mapping update ( tags: @melaka-usability-stock @nightly-usability-stock)', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Master product without variant available to Toko Offline only, validate unable stock mapping update
    */
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name = {name:'Auto Grouped Tiktok No Varian', sku:'AUT-Z-97003'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    await inventoryStockMappingPage.validatePemetaanStokPage();
    await inventoryStockMappingPage.validateOfflineChannelStockDisabled();
});

//flaky test
test('Validate able to cancel stock mapping update via Kembali button then redirect to Stok Inventori page ( tags: @melaka-usability-stock @nightly-usability-stock )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate able to cancel stock mapping update via Kembali button then redirect to Stok Inventori page
        - testcase/melaka/stock-management-list/Validate able to cancel stock mapping update via X (close) button then redirect to Stok Inventori page
    */
    const email = process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];
    const product_name = {name:'Auto Grouped Tiktok No Varian', sku:'AUT-Z-97003'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    await inventoryStockMappingPage.validatePemetaanStokPage();
    await inventoryStockMappingPage.clickKembaliButton();
    await inventoryStockMappingPage.validatePemetaanStokClosed();
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    await inventoryStockMappingPage.validatePemetaanStokPage();
    await inventoryStockMappingPage.clickCloseButton();
    await inventoryStockMappingPage.validatePemetaanStokClosed();
});

test('Validate do stock mapping decrease for tiktok product and stock mapping via Buat Semua Stok Seperti Stok Master ( tags: @e2e_inventory_stock_mapping_dekstop_staging_smoke_serial @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Master product available to Tiktok A, validate able stock mapping update if Ubah Stok smaller than Stok Saat Ini, validate to Stok Inventori page
        - testcase/melaka/stock-management-list/Validate Tiktok A's without variant and active connection is able for Ubah Stok via Buat Semua Stok Seperti Stok Master
    */
    // product that connected to Tiktok A
    const product_name = {name:'Auto Charger HP Tiktok A Usb', sku:'TIKTOK-CHARGER-A'};
    // login and go to stock inventory menu
    await loginPage.goToLoginPage();
    await loginPage.loginWithPromotionAccount();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product and choose pemetaan stock
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    // validate stock and do stock mapping decrease
    await inventoryStockMappingPage.validatePemetaanStokPage();
    await inventoryStockMappingPage.doStockMappingDecrease('tiktok', 'hypetest50');
    await inventoryStockMappingPage.clickSimpanButton();
    // do stock mapping click Buat Semua Stok Seperti Stok Master
    await inventoryStockPage.searchExactProductName(product_name);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    await inventoryStockMappingPage.doStockMappingSameLikeStockMaster();
    await inventoryStockPage.validateAfterStockMappingSameLikeMasterWithoutVariant('tiktok');
});

test('Validate do stock mapping decrease for Tiktok A & Tiktok B and stock mapping via Buat Semua Stok Seperti Stok Master ( tags: @e2e_inventory_stock_mapping_dekstop_staging_smoke_serial @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Master product available to Tiktok A, Tiktok B, validate able stock mapping update if Ubah Stok smaller than Stok Saat Ini, validate to Stok Inventori page
        - testcase/melaka/stock-management-list/Validate Tiktok A's with variant and active connection is able for Ubah Stok via Buat Semua Stok Seperti Stok Master
    */
   
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product = {name:'Auto kotak makan for tiktok a and tiktok b with variant', sku:'TIKTOK-BEKAL-AB-BLACK'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // login and go to stock inventory menu
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product and choose pemetaan stock
    await inventoryStockPage.searchExactProductName(product);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    // validate stock and do stock mapping decrease
    await inventoryStockMappingPage.validatePemetaanStokPage();
    await inventoryStockMappingPage.doStockMappingDecrease('tiktok', 'Hype 19');
    await inventoryStockMappingPage.doStockMappingDecrease('tiktok', 'hyperonica');
    await inventoryStockMappingPage.clickSimpanButton();
    // do stock mapping click Buat Semua Stok Seperti Stok Master
    await inventoryStockPage.searchExactProductName(product);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    await inventoryStockMappingPage.doStockMappingSameLikeStockMaster();
    await inventoryStockPage.validateAfterStockMappingSameLikeMasterWithoutVariant('tiktok');
});

test('Validate do stock mapping decrease for Tiktok, Tokopedia, & Shopee and stock mapping via Buat Semua Stok Seperti Stok Master ( tags: @e2e_inventory_stock_mapping_dekstop_staging_smoke_serial @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page})=> {
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Master product available to Tokopedia A, Shopee A, Tiktok A, validate able stock mapping update if Ubah Stok smaller than Stok Saat Ini, validate to Stok Inventori page
        - testcase/melaka/stock-management-list/Validate Tiktok A's without variant and active connection is able for Ubah Stok via Buat Semua Stok Seperti Stok Master
        - testcase/melaka/stock-management-list/Validate Tokopedia A's without variant and active connection is able for Ubah Stok via Buat Semua Stok Seperti Stok Master
        - testcase/melaka/stock-management-list/Validate Shopee A's without variant and active connection is able for Ubah Stok via Buat Semua Stok Seperti Stok Master
    */
    // product that connected to Tiktok, Shopee, Tokopedia
    const product = {name:'Seventh Auto Grouped Single Smartphone Case', sku:'Seventh Auto Grouped Single Smartphone Case'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithPromotionAccount();
    // login and go to stock inventory menu
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product and choose pemetaan stock
    await inventoryStockPage.searchExactProductName(product);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    // validate stock and do stock mapping decrease
    await inventoryStockMappingPage.validatePemetaanStokPage();
    await inventoryStockMappingPage.doStockMappingDecrease('tokopedia', 'SellerAPI-SaaS Staging');
    await inventoryStockMappingPage.doStockMappingDecrease('shopee', 'Adii Shop');
    await inventoryStockMappingPage.doStockMappingDecrease('tiktok', 'hypetest50');
    await inventoryStockMappingPage.clickSimpanButton();
    // do stock mapping click Buat Semua Stok Seperti Stok Master
    await inventoryStockPage.searchExactProductName(product);
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickPemetaanStokButton();
    await inventoryStockMappingPage.doStockMappingSameLikeStockMaster();
    await inventoryStockPage.clickLihatMarketplaceLainnya();
    await inventoryStockPage.validateAfterStockMappingSameLikeMasterWithoutVariant('tiktok');
    await inventoryStockPage.validateAfterStockMappingSameLikeMasterWithoutVariant('shopee');
    await inventoryStockPage.validateAfterStockMappingSameLikeMasterWithoutVariant('tokopedia');
});