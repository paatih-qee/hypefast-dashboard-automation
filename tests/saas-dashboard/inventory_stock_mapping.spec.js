const {test, request, expect} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let env = process.env.ENV;
let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    inventoryStockPage, inventoryStockMappingPage;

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

test('Master product without variant available to Toko Offline only, validate unable stock mapping update ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock )', async ({page})=> {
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

test('Validate able to cancel stock mapping update via Kembali button then redirect to Stok Inventori page ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=> {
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

