const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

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
});

test('Verified user click stock movement all( tags: @melaka-product-list )', async ({page})=>
{
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:''}

    // saas-2126 // saas-434
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // click lihat pemetaan stock
    await managementInventoryProductListPage.productListClickPergerakanStock();
    await managementInventoryStockMovementPage.stockMovementPageStaticText();
    // validate stock in card
    await managementInventoryStockMovementPage.validateStockInFilter(product);
    // validate stock out card
    await managementInventoryStockMovementPage.validateStockOutFilter(product);
    // validate popup import data and search
});

test('Verified user see stock movement specific product( tags: @melaka-product-list )', async ({page})=>
{
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:''}

    // saas-2126 saas-2083
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    // search the product 
    // validate the card
});

test('Validate stock movement for stock out barang rusak atau hilang( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2126 // saas-2083
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutRusakDanHilang(product1,product2);
    // access to stock movement
    await managementInventoryProductListPage.productListClickPergerakanStock();
    // validate on stock movement
    await managementInventoryStockMovementPage.validateStockOutProductDamageAndLost();
});

test('Validate stock movement for stock in pembelian product with variant( tags: @melaka-product-list )', async ({page})=>
{
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-2126 // saas-2083
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for shopee product with variant 
    await managementInventoryStockInPage.stockInProductWithVariantShopee(product)
    // click lihat pemetaan stock
    await managementInventoryProductListPage.productListClickPergerakanStock();
    // validate stock in pembelian variant in stock movement page
    await managementInventoryStockMovementPage.validateStockInPembelianWithVariant();
    // validate click lihat detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate lihat detail
});

test('Validate stock movement for stock out barang rusak atau hilang product with variant( tags: @melaka-product-list )', async ({page})=>
{
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-2126 // saas-2083
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access to stock movement page
    await managementInventoryStockOutPage.stockOutProductWithVariant();
    // validate stock in pembelian variant in stock movement page
    await managementInventoryStockMovementPage.validateStockOutDamageLostWithVariant();
    // validate click lihat detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate lihat detail
});
