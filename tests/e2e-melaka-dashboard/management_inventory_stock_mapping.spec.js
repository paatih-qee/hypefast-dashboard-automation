const { test } = require('@playwright/test');
const { SaaSDashboard } = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ManagementInventoryChannelAndStockAllocationPage } = require('../../pages/saas-dashboard/ManagementInventory_ChannelAndAllocationPage');

let saasDashboard, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMapping, 
    managementInventoryChannelAndStockAllocationPage, env

//full serial
//prodak yang di pakai jangan di pakai test manual, biasanya prodaknya di tandai namingnya pake nama auto, di akun a dan b
//less flaky
//akun shoppe kadang ga bisa nambah prodak atau edit dan stok alokasi karena kena pinalti, untuk production
//untuk file ini semua test jalan di staging, tidak di production
//kalo ada isue terkait shopi yang kena pinalti, test manual pake akun lain, multia@sdet.com pass Testingdev123
//beberapa test ga jalan karena refamp. yang jalan yang menggunakan page baru dan sudah di sesuaikan
//TESTNYA UDAH GA VALID KARENA PAGENYA UDAH GA ADA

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
    env = process.env.ENV;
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
    //depricated ga ada pagenya
    const product1 = { product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = { product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product3 = { product_name:'auto ban 016623', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product4 = { product_name:'Auto botol minum plastik tiktok A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-453
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate product list Tokopedia Shopee Tiktok
    await managementInventoryProductListPage.productListTokopediaShopeeTiktok();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // validate it redirect to stock mapping page
    await managementInventoryStockMapping.validateStockAllocationAndMappingPaging();
    await managementInventoryStockMapping.stockMappingValidateSearchFailed();
    await managementInventoryStockMapping.validateStockMappingSearchProduct(product1, product2);
    await managementInventoryStockMapping.validateStockMappingSimilarProduct(product3);
    await managementInventoryStockMapping.validateStockMappingSimilarProduct(product4);
    // click back
    // await managementInventoryStockMapping.stockMappingClickBack(); //not implemented yet
    // validate it redirect stock allocation page
    // await managementInventoryChannelAndStockAllocationPage.validateChannelAndAllocationStaticPage();
});

test('Verified User upload product stock to all channels use update sekaligus( tags:@flacky-need-fix @done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    //pagenya udah ga ada
    const product1 = { product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'2', tokopedia:'2', shopee:'2', melaka:'' }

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
    await managementInventoryStockMapping.stockMappingFkProductBulkUpdate(stock, product1);
    await homePage.goToProductListSubmenu();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // user validate the stock change and change back the stock
    await managementInventoryStockMapping.stockMappingChangeback(stock, product1);
});

test('Verified User upload variant stock to all channels use update sekaligus( tags: @done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{// oagenya udah ga ada
    const product1 = { product_name:'Auto basic stock variant 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variants:[]}
    const stock = { offline:'2', tokopedia:'2', shopee:'2'}
    const variants1 = { variant_name:'Merah', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const variants2 = {variant_name:'Hitam', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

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
    // await managementInventoryProductListPage.searchProductAndClickStockMapping(product1);// search is not implemented yet
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // user bulk update product with variant
    await managementInventoryStockMapping.stockMappingVariantBulkUpdate(product1, stock, variants1, variants2);
});

test('Verified User upload product stock to tokopedia use update sekaligus( tags: @melaka-product-list )', async ({page})=>
{// udah ga ada pagenya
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
    // udah ga ada pagenya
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
    // pagenya udah ga ada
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

test('Verified User upload product stock to all channel use update one by one ( tags: @done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    // ga ada pagenya
    const product1 = { product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'2', tokopedia:'2', shopee:'2', melaka:''}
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
    // validate product list
    await managementInventoryChannelAndStockAllocationPage.validateChannelAndAllocationStaticPage();
    // click stock mapping button
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationClickSeeStockMapping();
    // user validate the stock change and change back the stock
    await managementInventoryStockMapping.stockMappingChangeback(stock, product1);
});

test('Verified User upload product stock cancelled and User upload product stock click other menu( tags: @melaka-product-list )', async ({page})=>
{
    // pagenya udah ga ada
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

test('[Defect SAAS-3611] - Verified User upload stock mapping using stock more than melaka value using single update ( tags: @done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial )', async ({page})=>
{
    const product1 = { product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'100', tokopedia:'100', shopee:'100', melaka:'' }

    // saas-453 // saas-194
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
    // validate single update more than melaka stock
    await managementInventoryStockMapping.validateSingleUpdateError(stock, product1);
});

test('Verified User upload stock mapping using stock more than melaka value using bulk update( tags: @done-adjust @melaka-product-list @basic-stock-smoke-parallel @melaka-regression-basic-stock-parallel)', async ({page})=>
{
    // pagenya udah ga ada
    const product1 = { product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'100', tokopedia:'100', shopee:'100', melaka:'' }

    // saas-453 // saas-194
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
    // validate bulk update more than melaka stock
    await managementInventoryStockMapping.validateBulkUpdateError(stock, product1);
});

test('Verified User gets the problematic stock( tags: @done-adjust @melaka-product-list @management-inventory-sku-smoke-serial @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const product1 = { product_name:'Auto problematic product 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = { product_name:'Auto shopee  stock variant 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-219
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
    await managementInventoryStockMapping.validateProductMappingProductWithStockProblem(product1, product2);
});

test('Verified User access stock in from problematic stock banner ( tags: @done-adjust @melaka-product-list @management-inventory-sku-smoke-serial @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const product1 = { product_name:'Auto shopee  stock variant 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = { product_name:'auto problematic product 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-219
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
    await managementInventoryStockMapping.problematicStockAccessStockIn(product1);
    // validate stok in form problematic stock
    await managementInventoryStockInPage.validateStockInProblematicStock(product1,product2);
});

test('Verified User validate only selected product that can be edited in stock mapping( tags: @done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product1 = { product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'2', tokopedia:'2', shopee:'2', melaka:'' }

    // saas-453 // saas-194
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
    // search product and validate
    await managementInventoryStockMapping.validateProductChecklist(stock, product1);
});

// test case no longer valid, melaka market have webhook to always update stock
test('Verified User Melaka market gets the problematic stock( tags: @reseller-platform-r1 @parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const product1 = { product_name:'auto poster mobil 160523001', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'' , melaka_stock:''}
    const product2 = { product_name:'auto problematic variant 1505', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-219
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using Akun melka market
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate problem stock notif
    await managementInventoryProductListPage.productListClickProblemStockButton();
    await managementInventoryStockMapping.validateProblemStockNotif();
    await managementInventoryStockMapping.validateMMProductMappingProductWithStockProblem(product1, product2);
});

// test case no longer valid, melaka market have webhook to always update stock
test('Verified User Melaka market access stock in from problematic stock banner ( tags: @reseller-platform-r1 @parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const product1 = { product_name:'auto problematic variant 1505', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'' , melaka_stock:'34'}
    const product2 = { product_name:'poster mobil 050523001', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-219
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using Akun B
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate problem stock notif
    await managementInventoryProductListPage.productListClickProblemStockButton();
    await managementInventoryStockMapping.validateProblemStockNotif();
    await managementInventoryStockMapping.problematicStockAccessStockIn(product1);
    // validate stok in form problematic stock
    await managementInventoryStockInPage.validateMMStockInProblematicStock(product1,product2);
});

test('Verified User Melaka market update specific stock for specific product( tags: @reseller-platform-r1 @parallel @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_VENDOR_TIGA_EMAIL'], password:process.env[env+'_SAAS_VENDOR_TIGA_PASSWORD']}
    const product1 = { product_name:'auto kaos 1505003', product_sku:'ak-150503-s', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const stock ={ offline:'2', melaka_market:'2', melaka:''}


    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using melaka market user
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate and click access to specific product stock mapping page
    await managementInventoryProductListPage.firstMMProductClickStockMapping(product1);
    // change stock for selected product
    await managementInventoryStockMapping.stockMapMMSingleUpdateAllChannel(product1, stock);
    // validate and click access to specific product stock mapping page
    await managementInventoryProductListPage.firstMMProductClickStockMapping(product1);
    // user validate the stock change and change back the stock
    await managementInventoryStockMapping.stockMappingMMChangeback(stock, product1);
});

test('Verified User Melaka market update specific stock for specific product with variant( tags: @reseller-platform-r1 @parallel @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_VENDOR_TIGA_EMAIL'], password:process.env[env+'_SAAS_VENDOR_TIGA_PASSWORD']}
    const product1 = { product_name:'auto poster variant 1505006', product_sku:'ak-150503-s', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product1_variant1 ={ variant_name:'', variant_sku:'', melaka_stock:'', melaka_market:'', offline_stock:''}
    const product1_variant2 ={ variant_name:'', variant_sku:'', melaka_stock:'', melaka_market:'', offline_stock:''}
    const stock ={ offline:'2', melaka_market:'2', melaka:''}


    // saas-194
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using melaka market user
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate and click access to specific product stock mapping page
    await managementInventoryProductListPage.productMMVariantClickStockMapping(product1);
    // change stock for selected product
    await managementInventoryStockMapping.stockMapMMSingleUpdateAllVariant(product1, stock, product1_variant1, product1_variant2);
    // validate and click access to specific product stock mapping page
    await managementInventoryProductListPage.productMMVariantClickStockMapping(product1);
    // user validate the stock change and change back the stock
    await managementInventoryStockMapping.stockMappingMMVariantChangeback(product1, stock, product1_variant1, product1_variant2);
});