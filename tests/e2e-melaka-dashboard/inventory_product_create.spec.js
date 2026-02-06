const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { InventoryProductPage } = require('../../pages/saas-dashboard/Inventory_ProductPage');
let env = process.env.ENV;
let saaSDashboard, landingPage, homePage, loginPage, editProfilePage, editProfileChangeEmailPage, editProfileChangePasswordPage,
productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockOutPage, managementInventoryStockMovementPage,
detailEventPage, inventoryProductPage, inventoryProductAddProductPage

test.describe.configure({ mode: 'parallel' });
// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
//all palarel
// dekstop only
//@e2e_inventory_product_create_dekstop_staging_smoke_paralel 

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    loginPage = saaSDashboard.getLoginPage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saaSDashboard.getChangePasswordPage();
    homePage = saaSDashboard.getHomePage();
    productListPage = saaSDashboard.getProductListPage();
    managementInventoryProductListPage = saaSDashboard.getManagementInventoryProductListPage();
    managementInventoryStockInPage = saaSDashboard.getManagementInventoryStockInPage();
    managementInventoryStockOutPage = saaSDashboard.getManagementInventoryStockOutPage();
    managementInventoryStockMovementPage = saaSDashboard.getManagementInventoryStockMovementPage();
    inventoryProductPage = saaSDashboard.getInventoryProductPage();
    inventoryProductAddProductPage = saaSDashboard.getInventoryProductAddProductPage();
    detailEventPage = saaSDashboard.getDetailEventPage();
});

test('Verified user validate add product form - wrong input (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud-check-1)', async ({page})=>
{
    const add_product = {name:'', description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}

    // saas-224

    // login using verified user (no connection to any marketplace)
    await loginPage.goToLoginPage();
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await productListPage.userGoToCreateManualProduct();
    // validate hint
    await inventoryProductAddProductPage.validateHintAddProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductWrongInput(add_product);
});

test('Verified user validate add product with variant form - wrong input(tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}
    const variant = {name:'', description:'', price:'2000', stock:'30', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await productListPage.userGoToCreateManualProduct();
    // validate product in sku mapping
    await inventoryProductAddProductPage.validateAddVariantWrongInput(product,variant);
});

test('Verified user validate add product with variant form - valid input(tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @inventory-product @product-crud-check)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}
    const variant = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    // validate product in sku mapping
});