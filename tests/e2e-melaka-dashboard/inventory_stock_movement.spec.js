const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const {ManagementInventoryStockMovementDetailsPage} = require('../../pages/saas-dashboard/ManagementInventory_StockMovementDetailsPage');
const {ManagementInventoryStockMovementPage} = require('../../pages/saas-dashboard/ManagementInventory_StockMovementPage');
const {InventoryStockPage} = require('../../pages/saas-dashboard/Inventory_StockPage');

let saasDashboard, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMovementPage, 
    managementInventoryStockMovementDetailsPage, managementInventoryStockOutPage, inventoryStockPage, env

// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
// serial
// dekstop only
// @e2e_inventory_stock_movement_dekstop_staging_smoke_serial

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockInPage = saasDashboard.getManagementInventoryStockInPage();
    managementInventoryStockOutPage = saasDashboard.getManagementInventoryStockOutPage();
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
    managementInventoryStockMovementDetailsPage = saasDashboard.getManagementInventoryStockMovementDetailsPage();
    inventoryStockPage = saasDashboard.getInventoryStockPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Usability - verified user click stock movement all and filter (tags: @e2e_inventory_stock_movement_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/Validate empty state is shown, header values are 0 and Lihat Pergerakan Stok button disabled if user open Stok Inventori page on account connect to any all shops but still no products.txt
    */
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.stockMovementPageStaticText();
    // validate stock in card
    await managementInventoryStockMovementPage.validateStaticStockInFilter();
    // validate stock out card
    await managementInventoryStockMovementPage.validateStaticStockOutFilter();
});

test('Usability - verified user see stock movement specific product (tags: @e2e_inventory_stock_movement_dekstop_staging_smoke_serial @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/When user on Semua tab and do action of search exist product name then validate there are data of stok masuk and stok keluar related existing product name.txt
    */
    const product1 = {product_name:'Auto tokped ended 03', product_sku:'ATE03', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:''}
    const movement = {total_product:''}

    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // validate search by product name
    await managementInventoryStockMovementPage.searchMovementNameAndValidate(product1);
    // access to stock movement stock out and validate the card more than 5 product
    await managementInventoryStockMovementPage.validateFiveProductStockOut(product1,movement);
});
