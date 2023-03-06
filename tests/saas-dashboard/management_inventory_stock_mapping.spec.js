const { test } = require('@playwright/test');
const { SaaSDashboard } = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ManagementInventoryChannelAndStockAllocationPage } = require('../../pages/saas-dashboard/ManagementInventory_ChannelAndAllocationPage');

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
    managementInventoryStockMapping = saasDashboard.getManagementInventoryStockMapping();
    managementInventoryChannelAndStockAllocationPage = saasDashboard.getManagementInventoryChannelAndStockAllocation();
});

test('Verified User click stock mapping on product and validate back button( tags: @melaka-product-list )', async ({page})=>
{
    const product = { product_name:'', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-453
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    await managementInventoryProductListPage.firstProductClickStockMapping(product);
    // validate it redirect to stock mapping page
    // await managementInventoryStockMapping.validateStockMappingProduct(product); //not implemented yet
    // click back
    // await managementInventoryStockMapping.stockMappingClickBack();
    // validate it redirect to product page
    // await managementInventoryProductListPage.validateBackToProductPage(product);
});

test('Verified User click stock mapping on channel allocation and validate back button( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = { product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = { product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product3 = { product_name:'Auto', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-453
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // validate it redirect to stock mapping page
    await managementInventoryStockMapping.validateStockAllocationAndMappingPaging();
    await managementInventoryStockMapping.stockMappingValidateSearchFailed();
    await managementInventoryStockMapping.validateStockMappingSearchProduct(product1, product2);
    await managementInventoryStockMapping.validateStockMappingSimilarProduct(product3);
    // click back
    // await managementInventoryStockMapping.stockMappingClickBack(); //not implemented yet
    // validate it redirect stock allocation page
    // await managementInventoryChannelAndStockAllocationPage.validateChannelAndAllocationStaticPage();
});

test('Verified User upload product stock to all channels use update sekaligus( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'2', tokopedia:'2', shopee:'2' }

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    // await managementInventoryProductListPage.searchProductAndClickStockMapping(product1); // search is not implemented yet
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // user bulk update all product
    await managementInventoryStockMapping.stockMappingProductBulkUpdate(product1, stock);
});

test('Verified User upload variant stock to all channels use update sekaligus( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variants:[]}
    const stock = { offline:'50', tokopedia:'50', shopee:'50'}
    const variants1 = { variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const variants2 = {variant_name:'variant B', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);
    // Search sproduct with variant and click stock mapping
    await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);
    // user bulk update all product
    await managementInventoryStockMapping.stockMappingVariantBulkUpdate(product1, stock, variants1, variants2);
});

test('Verified User upload product stock to tokopedia use update sekaligus( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'50', tokopedia:'50', shopee:'50'}

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);
    // update tokopedia stock using bulk update
    await managementInventoryStockMapping.stockMappingProductBulkUpdateTokopedia(product1, stock);
});

test('Verified User upload product stock to shoopee use update sekaligus( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'50', tokopedia:'50', shopee:'50'}

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);
    // update tokopedia stock using bulk update
    await managementInventoryStockMapping.stockMappingProductBulkUpdateShopee(product1, stock);
});

test('Verified User upload product stock to tiktok use update sekaligus( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'50', tokopedia:'50', shopee:'50'}

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);
    // update tokopedia stock using bulk update
    await managementInventoryStockMapping.stockMappingProductBulkUpdateTiktok(product1, stock);
});

test('Verified User upload product stock to all channel use update one by one( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'2', tokopedia:'2', shopee:'2'}
    const iniatial_stock = { offline:'', tokopedia:'', shopee:''}

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    // await managementInventoryProductListPage.searchProductAndClickStockMapping(product1); // search is not implemented yet
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // search the product
    await managementInventoryStockMapping.stockMapSingleUpdateAllChannel(product1, stock, iniatial_stock);
});

test('Verified User upload product stock cancelled and User upload product stock click other menu( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Search selected product and click stock mapping
    //await managementInventoryProductListPage.searchProductAndClickStockMapping(product1); // search is not implemented yet
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // validate click cancel
    await managementInventoryStockMapping.stockMappingCancel(product1);
    // Search selected product and click stock mapping
    await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);
    // validate click other
    await managementInventoryStockMapping.stockMappingClickOtherMenu(product1);
});

test('Verified User upload stock mapping using stock more than melaka value using single update( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-453
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // click stock mapping button
    // validate change stok one by one more than melaka value
    // validate change stok using bulk update more than melaka value
});

test('Verified User upload stock mapping using stock more than melaka value using bulk update( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-453
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // click stock mapping button
    // validate change stok one by one more than melaka value
    // validate change stok using bulk update more than melaka value
});

test('Verified User gets the problematic stock ( tags: @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using Akun B
    await loginPage.loginWithPromotionVoucherAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate problem stock notif
    await managementInventoryProductListPage.productListClickProblemStockButton();
    await managementInventoryStockMapping.validateProblemStockNotif();
});

test('Verified User validate only selected product that can be edited in stock mapping( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = { product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-453
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // click stock mapping button
    // search product
    // validate 
});
