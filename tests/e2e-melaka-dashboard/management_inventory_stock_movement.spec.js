const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ManagementInventoryStockMovementDetailsPage } = require('../../pages/saas-dashboard/ManagementInventory_StockMovementDetailsPage');

let saasDashboard, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMovementPage, 
    managementInventoryStockMovementDetailsPage, managementInventoryStockOutPage, env

test.describe.configure({ mode: 'parallel' });

//ada palarel ada seri
//prodak yang di pakai jangan di pakai test manual, biasanya prodaknya di tandai namingnya pake nama auto, di akun a dan b
//less flaky
//akun shoppe kadang ga bisa nambah prodak atau edit dan stok alokasi karena kena pinalti, untuk production
//untuk file ini semua test jalan di staging, tidak di production
//kalo ada isue terkait shopi yang kena pinalti, test manual pake akun lain, multia@sdet.com pass Testingdev123
//@e2e-inventory-stock-movement-dekstop-serial @e2e-inventory-stock-movement-dekstop-paralel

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
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Verified user click stock movement all and filter( tags: @e2e-inventory-stock-movement-dekstop-paralel @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    // saas-2126 // saas-434
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // click lihat pemetaan stock
    await managementInventoryProductListPage.productListClickPergerakanStock();
    await managementInventoryStockMovementPage.stockMovementPageStaticText();
    // validate stock in card
    await managementInventoryStockMovementPage.validateStaticStockInFilter();
    // validate stock out card
    await managementInventoryStockMovementPage.validateStaticStockOutFilter();
    // validate popup import data and search
});

test('Verified user see stock movement specific product( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto tokped ended 03', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:''}
    const movement = {total_product:''}

    // saas-2126 saas-2083 saas-2816
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    await managementInventoryProductListPage.accessSpecificStockMovement(product1);
    // access to stock movement stock out and validate the card more than 5 product
    await managementInventoryStockMovementPage.validateFiveProductStockOut(product1,movement);
});

test('Validate stock movement for stock out barang rusak atau hilang ( tags: @e2e-inventory-stock-movement-dekstop-serial @e2e-inventory-stock-movement-dekstop-serial @details-done @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',total_stock_out:'2',cost_price:'111',total_cost_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const movement_info = {category_activity:'', activity_date:'', saving_notes:'only for testing'};

    // saas-2126 // saas-2083
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutWithCostPriceRusakDanHilangAndDetails(movement_info,product1);
    // access stock movement 
    await managementInventoryStockMovementPage.validateStockOutProductDamageAndLost(movement_info,product1);
    // access to stock movement detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate stock out movement detail
    await managementInventoryStockMovementDetailsPage.validateDetailStockOutProduct(movement_info, product1);
    // click to access product list sub menu
    await homePage.goToProductListSubmenu();
    // validate it moves to product list page
    await managementInventoryProductListPage.validateProductListPageStaticText(); // SAAS-4150
});

test('Validate stock movement for stock in pembelian product with variant( tags: @e2e-inventory-stock-movement-dekstop-serial @details-done @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product = {product_name:'Auto basic stock variant 01', product_sku:'', product_available_stock:'',product_cost_price:'',product_total_cost_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_total_stock_in:'2',variant_cost_price:'121', variant_total_cost_price:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_total_stock_in:'2',variant_cost_price:'121', variant_total_cost_price:''}
    const movement_info = {category_activity:'', activity_date:'', saving_notes:'only for testing'};

    // saas-2126 // saas-2083
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for shopee product with variant 
    await managementInventoryStockInPage.stockInWithCostProductWithVariant(movement_info, product, product_variant1, product_variant2);
    // validate stock in pembelian variant in stock movement page
    await managementInventoryStockMovementPage.validateStockInPembelianWithVariant(product, product_variant1, product_variant2);
    // validate click lihat detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate detail stock in
    await managementInventoryStockMovementDetailsPage.validateDetailStockInVariantProduct(movement_info, product, product_variant1, product_variant2);
});

test('Validate stock movement for stock out barang rusak atau hilang product with variant( tags: @e2e-inventory-stock-movement-dekstop-serial @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product = {product_name:'Auto basic stock variant 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_total_stock_out:'2',variant_cost_price:'111', variant_total_cost_price:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_total_stock_out:'2',variant_cost_price:'111', variant_total_cost_price:''}

    // saas-2126 // saas-2083
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access to stock movement page
    await managementInventoryStockOutPage.stockOutWithCostProductWithVariant(product, product_variant1, product_variant2);
    // validate stock in pembelian variant out stock movement page
    await managementInventoryStockMovementPage.validateStockOutDamageLostWithVariant(product, product_variant1, product_variant2);
    // validate click lihat detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate lihat detail
});

// Related defect SAAS-3992
test('Validate bread crumb on stock in and stock out ( tags:@melaka-product-list )', async ({page})=>
{
    
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // back again to product list sub menu
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
});

test('Verified user melaka market validate stock movement for stock out barang rusak atau hilang using product without variant ( tags: @reseller-platform-r2)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product1 = {product_name:'auto melaka market 080501', product_sku:'', product_available_stock:'',total_stock_out:'2',cost_price:'111',total_cost_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const movement_info = {category_activity:'', activity_date:'', saving_notes:'only for testing'};

    // saas-2126 // saas-2083
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutWithCostPriceRusakDanHilangAndDetails(movement_info,product1);
    // access stock movement 
    await managementInventoryStockMovementPage.validateStockOutProductDamageAndLost(movement_info,product1);
    // access to stock movement detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate stock out movement detail
    await managementInventoryStockMovementDetailsPage.validateDetailStockOutProduct(movement_info, product1);
    // click to access product list sub menu
    await homePage.goToProductListSubmenu();
    // validate it moves to product list page
    await managementInventoryProductListPage.validateProductListPageStaticText(); 
});

test('Verified user melaka market Validate stock movement for stock out barang rusak atau hilang using product with variant( tags: @reseller-platform-r2)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {product_name:'chino pants 050523004', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_total_stock_out:'2',variant_cost_price:'111', variant_total_cost_price:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_total_stock_out:'2',variant_cost_price:'111', variant_total_cost_price:''}

    // saas-2126 // saas-2083
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access to stock movement page
    await managementInventoryStockOutPage.stockOutWithCostProductWithVariant(product, product_variant1, product_variant2);
    // validate stock in pembelian variant out stock movement page
    await managementInventoryStockMovementPage.validateStockOutDamageLostWithVariant(product, product_variant1, product_variant2);
    // validate click lihat detail
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    // validate lihat detail
});

test('User validate search product by product name (tags: @e2e-inventory-stock-movement-dekstop-paralel @search-movement @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
    const product1 = {product_name:'Auto shopee 231001', product_sku:'SP2301', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto shopee 221001', product_sku:'SP2201', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    await managementInventoryProductListPage.productListClickPergerakanStock();
    // validate search by product name
    await managementInventoryStockMovementPage.searchMovementNameAndValidate(product1, product2);
});

test('User validate search product by product SKU (tags: @e2e-inventory-stock-movement-dekstop-paralel @search-movement @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
    const product1 = {product_name:'Auto shopee 231001', product_sku:'SP2301', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto shopee 221001', product_sku:'SP2201', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    await managementInventoryProductListPage.productListClickPergerakanStock();
    // validate search by product sku
    await managementInventoryStockMovementPage.searchMovementSkuAndValidate(product1, product2);
});

test('User validate search product not found (tags: @e2e-inventory-stock-movement-dekstop-paralel @search-movement @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    await managementInventoryProductListPage.productListClickPergerakanStock();
    // validate search by product sku
    await managementInventoryStockMovementPage.searchMovementNotFound();
});

test('User validate filter on stock movement page (tags:@movement-filter)', async ({page})=>
{
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    await managementInventoryProductListPage.productListClickPergerakanStock();
    // validate search by product sku
    await managementInventoryStockMovementPage.validateFilterMovement();
});