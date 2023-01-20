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
});

test('Verified user add stock in validate stock in form page( tags: @melaka-product-list )', async ({page})=>
{
    // saas-193
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPage();
});

test('Verified user fill stock in form for pembelian only for Tokopedia & validate the result to the MP( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input as tokopedia 
    await managementInventoryStockInPage.stockInChannelTokopedia();
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian only for Shopee & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input as shopee 
    await managementInventoryStockInPage.stockInChannelShopee();
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian only for Tiktok & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input as tiktok 
    await managementInventoryStockInPage.stockInChannelTiktok();
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian only for All channel & validate the result to the each active MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input as all active channel 
    await managementInventoryStockInPage.stockInChannelAllChannel();
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant only for Tokopedia & validate the result to the MP( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product1_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product1_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    
    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for tokopedia product with variant 
    await managementInventoryStockInPage.stockInProductWithVariantTokopedia(...product)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant only for Shopee & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product1_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product1_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for shopee product with variant 
    await managementInventoryStockInPage.stockInProductWithVariantShopee(...product)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant only for Tiktok & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product1_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product1_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for tiktok product with variant 
    await managementInventoryStockInPage.stockInProductWithVariantTiktok(...product)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant for all active channel & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product1_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product1_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for all active channel product with variant 
    await managementInventoryStockInPage.stockInProductWithVariantAllChannel(...product)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified User cancel stock in form ( tags: @melaka-product-list )', async ({page})=>
{
    // saas-193
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (have connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPage();
    // validate click kembali page
    await managementInventoryStockInPage.clickBackButton();
    // validate back to product list page
    await managementInventoryProductListPage.validateProductListPageStaticText();
    // access stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    await managementInventoryStockInPage.validateStockInInitialPage();
    // input some field
    await managementInventoryStockInPage.selectAndAddProductFromPopup(...product);
    // validate click batalkan button
    await managementInventoryStockInPage.clickCancelButton();
    // redirect to product list button
    await managementInventoryProductListPage.validateProductListPageStaticText();
});

test('Verified User trigger refresh button after fill stock in form ( tags: @melaka-product-list )', async ({page})=>
{
    // saas-193
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (have connection to any marketplace)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPage();
    // input some field
    await managementInventoryStockInPage.selectAndAddProductFromPopup(...product);
    // validate trigger refresh button
    await managementInventoryStockInPage.refreshStockInPage();
    // validate back to stock in initial page
    await managementInventoryStockInPage.validateStockInInitialPage();
});
