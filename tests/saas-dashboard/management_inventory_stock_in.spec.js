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
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
    managementInventoryStockMovementDetailsPage = saasDashboard.getManagementInventoryStockMovementDetailsPage();
    env = process.env.ENV;
});

test('Verified user add stock in validate stock in form page ( tags: @melaka-product-list @melaka-parallel @melaka-regression-products-parallel @smoke-test-melaka-inventory-parallel)', async ({page})=>
{
    const product1 = {product_name:'only product tokped 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 // saas-233
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.validateProductListPageStaticText();
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPage();
    await managementInventoryStockInPage.validateStockInExpand();
    await managementInventoryStockInPage.validateAddProductPopup(product1);
});

test('Verified user fill stock in form for pembelian only for Tokopedia and complete the stock in( tags: @melaka-product-list @melaka-parallel @melaka-regression-products-parallel )', async ({page})=>
{
    const product1 = {product_name:'only product tokped 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'only product tokped 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2292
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
    await managementInventoryStockInPage.stockInChannelTokopedia(product1, product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian only for Shopee and complete the stock in( tags: @melaka-product-list @melaka-parallel @melaka-regression-products-parallel )', async ({page})=>
{
    const product1 = {product_name:'only product shopee 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2292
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
    await managementInventoryStockInPage.stockInChannelShopee(product1,product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian only for Tiktok & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2292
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
    // input as tiktok 
    await managementInventoryStockInPage.stockInChannelTiktok(product1,product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('// Defect SAAS-5767 - Verified user fill stock in form for pembelian only for All channel and complete the stock in( tags: @melaka-product-list @basic-stock-smoke-serial @melaka-regression-basic-stock-serial )', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2289 saas-2292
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
    // input as all active channel 
    await managementInventoryStockInPage.stockInChannelAllChannel(product1,product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant only for Tokopedia & validate the result to the MP( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    
    // saas-193 saas-2292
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
    await managementInventoryStockInPage.stockInProductWithVariantTokopedia(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant only for Shopee & validate the result to the MP ( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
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
    await managementInventoryStockInPage.stockInProductWithVariantShopee(product, product_variant1, product_variant2, product_variant3, product_variant4)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian using product with variant only for Tiktok & validate the result to the MP ( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product1_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product1_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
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

test('Verified user fill stock in form for pembelian using product with variant for all active channel & validate the result to the MP ( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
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
    await managementInventoryStockInPage.stockInProductWithVariantAllChannel(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified User select product for Pembelian ( tags: @melaka-product-list @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1);
    // validate product added
    await managementInventoryStockInPage.validateProductAddedToProductList(product1);
});    

test('Verified User select product again for Pembelian and verified on product list( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add product 1
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1);
    // validate product added 1
    await managementInventoryStockInPage.validateProductAddedToProductList(product1);
    // validate delete product from product list
    await managementInventoryStockInPage.clickRemoveAddedProduct(product1);
    // add 2nd product and validate
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1,product2);
    // search on product list and validate
    await managementInventoryStockInPage.validateProductAddedToProductList(product1, product2);
});

test('Verified User search product on product list modal success and search failed( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // validate search product not found
    await managementInventoryStockInPage.validateSearchOnAddProductPopup(product1);
});

test('Verified User remove product through product list modal( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const new_product = {product_name:'Auto multi ended 03', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product and validate remove product from popup modal
    await managementInventoryStockInPage.addProductAndRemoveProductFromPopup(new_product, product1, product2);
});

test('Verified User remove variant from product through product list modal( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    
    // saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product with variant and then remove the variant from modal list
    await managementInventoryStockInPage.addProductAndRemoveVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Verified User only add 1 variant from product with variant in stockin form ( tags: @melaka-product-list @basic stock)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    
    // saas-2289
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // search product with variant, only add 1 variant
    await managementInventoryStockInPage.addProductWithVariantOnlyOneVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // validate product list, only one variant added
    await managementInventoryStockInPage.validateProductWithOnlyOneVariantAdded(product, product_variant1, product_variant2, product_variant3, product_variant4);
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

test('Verified User edit product stock and cost price for Pembelian using single setting( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1,product2);
    // input single stock and harga modal
    await managementInventoryStockInPage.singleUpdateStockIn(product1,product2);
    // validate product in product list
    await managementInventoryStockInPage.validateProductAddedToProductList(product1,product2);
});

test('Verified User with product and variant edit stock and cost price for Pembelian using single setting( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // input single stock and harga modal and validate
    await managementInventoryStockInPage.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Verified User remove product for Pembelian from product list( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1,product2);
    // remove product from the list
    await managementInventoryStockInPage.validateRemoveProductFromList(product1,product2);
});

test('Verified User click pilih semua and reset button( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2291
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // validate bulk update and reset checklist
    await managementInventoryStockInPage.validateBulkUpdateAndReset();
    
});

test('Verified User bulk remove product for Pembelian( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2291
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // remove the product using bulk update
    await managementInventoryStockInPage.validateRemoveBulkUpdate(product1, product2);
});

test('Verified User bulk edit product cost price for Pembelian( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'120000', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'120000', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2291
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // change product cost using bulk update and validate
    await managementInventoryStockInPage.validateProductCostBulkUpdate(product1, product2)
});

test('Verified User bulk edit product stock for Pembelian( tags:  @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:'3'}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:'3'}

    // saas-2291
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelian();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // change product stock using bulk update and validate
    await managementInventoryStockInPage.validateProductStockBulkUpdate(product1, product2);
});

test('// Defect SAAS-5767 Verified user fill stock in form for pembelian only for Melaka market and complete the stock in( tags: @reseller-platform-r1 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product1 = {product_name:'auto melaka market 080501', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'auto melaka market 090501', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // melaka market
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input as melaka market 
    await managementInventoryStockInPage.stockInChannelMelakaMarket(product1, product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
    await managementInventoryStockMovementPage.stockMovementMMAccessStockInPembelian(product1, product2);
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    await managementInventoryStockMovementDetailsPage.validateMMDetailStockInProduct(product1, product2);
});

test('Verified user fill stock in form for pembelian using product with variant only for Melaka market & validate the result to the MP( tags: @reseller-platform-r1 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const product = {product_name:'auto variant mm v080502', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    
    // saas-193 saas-2292
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to pemetaan stock page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input for melaka market product with variant 
    await managementInventoryStockInPage.stockInProductWithVariantMelakaMarket(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await managementInventoryStockMovementPage.stockMovementMMAccessStockInPembelianVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    //await managementInventoryStockMovementDetailsPage.validateDetailMMStockInVariantProduct(movement_info, product, product_variant1, product_variant2);
});
