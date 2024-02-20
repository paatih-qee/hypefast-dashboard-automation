const { test } = require('@playwright/test');
const { SaaSDashboard } = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ManagementInventoryChannelAndStockAllocationPage } = require('../../pages/saas-dashboard/ManagementInventory_ChannelAndAllocationPage');

let saasDashboard, env, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMapping, 
    managementInventoryChannelAndStockAllocationPage

// serial dan paralel
//prodak yang di pakai jangan di pakai test manual, biasanya prodaknya di tandai namingnya pake nama auto, di akun a dan b
//less flaky
//akun shoppe kadang ga bisa nambah prodak atau edit dan stok alokasi karena kena pinalti, untuk production
//untuk file ini semua test jalan di staging, tidak di production
//kalo ada isue terkait shopi yang kena pinalti, test manual pake akun lain, multia@sdet.com pass Testingdev123
//kalo run bareng sama API, biasanya flaky tapi ada retry, di test ini ga ada predevine menggunakan API, tapi karena pengecekan data  yang bikin flaky
// ALL TEST UDAH GA VALID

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

test('Verified User click Channel setting icon( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate 
    await managementInventoryChannelAndStockAllocationPage.validateChannelAndAllocationStaticPage();
});

test('Verified User change and save offline channel allocation( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const stock_allocation = {offline_stock:'90%', tokopedia_stock:'90%', shopee_stock:'90%',tiktok_stock:'90%',initial_stock:'100%'}
    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change channel allocation stock
    await managementInventoryChannelAndStockAllocationPage.validateChangeStockAllocation(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate stock changes and change it back to initial state 
    await managementInventoryChannelAndStockAllocationPage.validateStockAllocationAndChangesItBack(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
});

test('Verified User change and save Tokopedia channel allocation( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const stock_allocation = {offline_stock:'90%', tokopedia_stock:'90%', shopee_stock:'90%',tiktok_stock:'90%',initial_stock:'100%'}

    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change channel allocation stock
    await managementInventoryChannelAndStockAllocationPage.validateChangeTokopediaStockAllocation(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate stock changes and change it back to initial state 
    await managementInventoryChannelAndStockAllocationPage.validateTokopediaAllocationAndChangesItBack(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
});

test('Verified User change and save Shopee channel allocation( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const stock_allocation = {offline_stock:'90%', tokopedia_stock:'90%', shopee_stock:'90%',tiktok_stock:'90%',initial_stock:'100%'}

    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change channel allocation stock
    await managementInventoryChannelAndStockAllocationPage.validateChangeShopeeStockAllocation(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate stock changes and change it back to initial state 
    await managementInventoryChannelAndStockAllocationPage.validateShopeeAllocationAndChangesItBack(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
});

test('Verified User change and save Tiktok channel allocation( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial))', async ({page})=>
{
    const stock_allocation = {offline_stock:'90%', tokopedia_stock:'90%', shopee_stock:'90%',tiktok_stock:'90%',initial_stock:'100%'}

    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change channel allocation stock
    await managementInventoryChannelAndStockAllocationPage.validateChangeTiktokStockAllocation(stock_allocation);
    // validate snack bar success in product list page
    // await managementInventoryProductListPage.stockAllocationChanngeSuccess(); // its not implemented yet on basic stock R1
    // access to setting page
    // await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate stock changes and change it back to initial state 
    // await managementInventoryChannelAndStockAllocationPage.validateTiktokAllocationAndChangesItBack(stock_allocation);
    // validate snack bar success in product list page
    // await managementInventoryProductListPage.stockAllocationChanngeSuccess();
});

test('Verified User changes and save All active channel allocation( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial))', async ({page})=>
{
    const stock_allocation = {offline_stock:'90%', tokopedia_stock:'90%', shopee_stock:'90%',tiktok_stock:'90%',initial_stock:'100%'}

    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change channel allocation stock
    await managementInventoryChannelAndStockAllocationPage.validateChangeAllStockAllocation(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate stock changes and change it back to initial state 
    await managementInventoryChannelAndStockAllocationPage.validateAllChannelAllocationAndChangesItBack(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
});

test('Verified user edit channel allocation and then cancel channel allocation( tags: @melaka-product-list)', async ({page})=>
{
    const stock_allocation = {offline_stock:'90%', tokopedia_stock:'90%', shopee_stock:'90%',tiktok_stock:'90%',initial_stock:'100%'}

    // saas-228 // saa-2722
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change validate back button and cancel button
    await managementInventoryChannelAndStockAllocationPage.validateCancelOnStockAllocation(stock_allocation);
});

test('Verified User edit channel allocation go to another page( tags: @melaka-product-list)', async ({page})=>
{
    const stock_allocation = {offline_stock:'', tokopedia_stock:'', shopee_stock:'',tiktok_stock:'',initial_stock:'100'}

    // saas-228 // saas-2722
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change validate back button and cancel button
    await managementInventoryChannelAndStockAllocationPage.validateClickAnotherPageWhileEdit(stock_allocation);
});

test('Verified User save Tokopedia as channel priority and change it back( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const stock_allocation = {offline_stock:'', tokopedia_stock:'', shopee_stock:'',tiktok_stock:'',initial_stock:'100'}
    // saas-228 // saas-2722
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User change priority channel to tokopedia
    await managementInventoryChannelAndStockAllocationPage.changePriorityFromNoneToTokped();
    // validate channel priority is tokped
    await managementInventoryProductListPage.productListClickChannelAndStock();
    await managementInventoryChannelAndStockAllocationPage.validatePriorityChangeTokopedia();

});

test('Verified User save Shopee as channel priority and change it back( tags: @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const stock_allocation = {offline_stock:'', tokopedia_stock:'', shopee_stock:'',tiktok_stock:'',initial_stock:'100'}
    // saas-228
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User change priority channel to shopee
    await managementInventoryChannelAndStockAllocationPage.changePriorityFromNoneToShopee();
    // validate channel priority is tokped
    await managementInventoryProductListPage.productListClickChannelAndStock();
    await managementInventoryChannelAndStockAllocationPage.validatePriorityChangeShopee();
});

test('Verified User save Melaka market as channel priority and change it back( tags: @reseller-platform-r1 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const stock_allocation = {offline_stock:'', tokopedia_stock:'', shopee_stock:'',tiktok_stock:'',initial_stock:'100'}
    
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User change priority channel to tokopedia
    await managementInventoryChannelAndStockAllocationPage.changePriorityFromNoneToMelakaMarket();
    // validate channel priority is tokped
    await managementInventoryProductListPage.productListClickChannelAndStock();
    await managementInventoryChannelAndStockAllocationPage.validatePriorityChangeMelakaMarket();
});

test('Verified User change and save Melaka market channel allocation( tags: @reseller-platform-r1 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const stock_allocation = {offline_stock:'90%', melaka_market_stock:'90%',initial_stock:'100%'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // User validate change channel allocation stock
    await managementInventoryChannelAndStockAllocationPage.validateChangeMelakaMarketStockAllocation(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
    // access to setting page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    // validate stock changes and change it back to initial state 
    await managementInventoryChannelAndStockAllocationPage.validateMelakaMarketAllocationAndChangesItBack(stock_allocation);
    // validate snack bar success in product list page
    await managementInventoryProductListPage.stockAllocationChanngeSuccess();
});
