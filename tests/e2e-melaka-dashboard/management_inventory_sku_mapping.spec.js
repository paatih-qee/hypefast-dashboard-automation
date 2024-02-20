const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    managementInventorySkuMappingPage

//full serial
//prodak yang di pakai jangan di pakai test manual, biasanya prodaknya di tandai namingnya pake nama auto, di akun a dan b
//less flaky
//akun shoppe kadang ga bisa nambah prodak atau edit karena kena pinalti, untuk production
//untuk file ini semua test jalan di staging, tidak di production
//kalo ada isue terkait shopi yang kena pinalti, test manual pake akun lain, multia@sdet.com pass Testingdev123
//@e2e-inventory-sku-mapping-staging-dekstop-serial

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    registerPage = saasDashboard.getRegisterPage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockMapping = saasDashboard.getManagementInventoryStockMapping();
    managementInventoryChannelAndStockAllocationPage = saasDashboard.getManagementInventoryChannelAndStockAllocation();
    managementInventorySkuMappingPage = saasDashboard.getManagementInventorySkuMappingPage();
    await loginPage.goToLoginPage();
});

test('Verified user access to SKU mapping page (tags: @done-sku2 @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product = {name:'251001 shopee product', product_sku:'SPT2501', }

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    await managementInventoryProductListPage.accessSkuMappingPage();
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateShowProductPerPage();
});

test('Verified user validate sku mapping page using product exist in all channel(tags: @e2e-inventory-sku-mapping-staging-dekstop-serial @done-sku2 @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product = {name:'Auto basic stock 05', product_sku:'0103abs05', }

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    await managementInventoryProductListPage.accessSkuMappingPage()
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateAllChannelProduct(product);
    // Edit melaka product
    // await managementInventorySkuMappingPage.accessEditMelakaProduct(product);
});

test('Verified user validate sku mapping page using product only in melaka and offline channel(tags:@done-sku2 @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product = {name:'testa nama valid', product_sku:'TES-Z-01940', }

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    await managementInventoryProductListPage.accessSkuMappingPage()
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateOnlyMelakaProduct(product);
    // Edit melaka product
    // await managementInventorySkuMappingPage.validateAddTokopedia(product); // not implemented yet waiting story upload to channel
    // await managementInventorySkuMappingPage.validateAddShopee(product);  // not implemented yet waiting story upload to channel
});

test('Verified user validate sku mapping page using product only in tokopedia(tags: @done-sku2 @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product = {name:'Auto tokped ended 01', product_sku:'ATE01', }

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    await managementInventoryProductListPage.accessSkuMappingPage()
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateMelakaTokopediaProduct(product);
    // Edit melaka product
    await managementInventorySkuMappingPage.validateEditTokopedia(product);
    await managementInventorySkuMappingPage.validateDeleteTokopedia(product);
});

test('Verified user validate sku mapping page using product only in shopee - validate action edit(tags:@e2e-inventory-sku-mapping-staging-dekstop-serial @done-sku2 @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product = {name:'251001 shopee product', product_sku:'SPT2501', }

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    await managementInventoryProductListPage.accessSkuMappingPage()
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateMelakaShopeeProduct(product);
    // Edit melaka product
    await managementInventorySkuMappingPage.validateEditShopee(product);
});

test('Verified user validate sku mapping page using product only in shopee - validate action delete(tags:@sku-flacky @done-sku2 @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const product = {name:'251001 shopee product', product_sku:'SPT2501', }

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    await managementInventoryProductListPage.accessSkuMappingPage()
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateMelakaShopeeProduct(product);
    // Edit melaka product
    await managementInventorySkuMappingPage.validateDeleteShopee(product);
});
