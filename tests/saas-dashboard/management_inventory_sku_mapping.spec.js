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
    registerPage = saasDashboard.getRegisterPage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockMapping = saasDashboard.getManagementInventoryStockMapping();
    managementInventoryChannelAndStockAllocationPage = saasDashboard.getManagementInventoryChannelAndStockAllocation();

});

test('Verified user validate sku mapping page using product exist in all channel(tags: @melaka-product-list)', async ({page})=>
{
    const product1 = {product_name:'', product_sku:'', }

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // validate the product on sku mapping
    // await managementInventorySkuMappingPage.validateAllChannelProduct(product);
    // Edit melaka product
    // await managementInventorySkuMappingPage.accessEditMelakaProduct(product);
});

test('Verified user validate sku mapping page using product only in melaka and offline channel(tags: @melaka-product-list)', async ({page})=>
{
    const product1 = {product_name:'', product_sku:'', }

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateOnlyMelakaProduct(product);
    // Edit melaka product
    await managementInventorySkuMappingPage.validateAddTokopedia(product);
    await managementInventorySkuMappingPage.validateAddShopee(product);
});

test('Verified user validate sku mapping page using product only in tokopedia(tags: @melaka-product-list)', async ({page})=>
{
    const product1 = {product_name:'', product_sku:'', }

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateMelakaTokopediaProduct(product);
    // Edit melaka product
    await managementInventorySkuMappingPage.validateEditTokopedia(product);
    await managementInventorySkuMappingPage.validateDeleteTokopedia(product);
});

test('Verified user validate sku mapping page using product only in shopee(tags: @melaka-product-list)', async ({page})=>
{
    const product1 = {product_name:'', product_sku:'', }

    // saas-2290
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // validate the product on sku mapping
    await managementInventorySkuMappingPage.validateMelakaShopeeProduct(product);
    // Edit melaka product
    await managementInventorySkuMappingPage.validateEditShopee(product);
    await managementInventorySkuMappingPage.validateDeleteShopee(product);
});