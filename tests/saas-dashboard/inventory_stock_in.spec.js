const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const {InventoryStockPage} = require('../../pages/saas-dashboard/Inventory_StockPage');

let saasDashboard, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMovementPage, 
    managementInventoryStockMovementDetailsPage, inventoryStockPage, env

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
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
    managementInventoryStockMovementDetailsPage = saasDashboard.getManagementInventoryStockMovementDetailsPage();
    inventoryStockPage = saasDashboard.getInventoryStockPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Usability - verified user add stock in validate stock in form page (tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/User click Tambah Stok Baru Then user see Tambah Stok Baru page with its default state.txt
    */
    const product1 = {product_name:'only product tokped 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPage();
    await managementInventoryStockInPage.validateStockInExpand();
    await managementInventoryStockInPage.validateAddProductPopup(product1);
});
