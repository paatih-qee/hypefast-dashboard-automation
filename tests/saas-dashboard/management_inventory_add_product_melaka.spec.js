const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ManagementInventoryAddMelakaProductPage } = require('../../pages/saas-dashboard/ManagementInventory_AddMelakaProductPage');
const { ManagementInventorySkuMappingPage } = require('../../pages/saas-dashboard/ManagementInventory_SkuMappingPage');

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
    managementInventoryAddMelakaProductPage = saasDashboard.getManagementInventoryAddMelakaProductPage();
    managementInventorySkuMappingPage = saasDashboard.getManagementInventorySkuMappingPage();

});

test('Verified user validate add product form - wrong input(tags: @melaka-basic-sku @basic-sku-non-create)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

    // saas-224 
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // user click add new melaka product
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductWrongInput();
});

test('Verified user validate add product with variant form - wrong input(tags: @melaka-basic-sku @basic-sku-non-create)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}
    const variant = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // user click add new melaka product
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateVariantWrongInput(product,variant);
});

test('Verified user validate add product and move to another page (tags: @melaka-basic-sku)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // access to sku mapping page
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateAddProductClickOther();
});

test('Verified user add product only to melaka channel(tags: @melaka-product-list)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // user click add new melaka product
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductMelakaInput();
    // select only update to melaka
    await managementInventoryAddMelakaProductPage.validateSaveOnlyToMelaka();
    // validate the product on SKU mapping
});

test('Verified user add melaka product and shopee(tags: @melaka-product-list)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // user click add new melaka product
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductMelakaInput();
    // select only update to melaka & shopee
    await managementInventoryAddMelakaProductPage.validateSaveToShopee();
    // validate the product on SKU mapping
});

test('Verified user add melaka product and tokopedia(tags: @melaka-product-list)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}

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
    // user click add new melaka product
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductMelakaInput();
    // select only update to melaka & tokopedia
    await managementInventoryAddMelakaProductPage.validateSaveToTokopedia();
    // validate the product on SKU mapping
});

test('Verified user add product with variant(tags: @melaka-product-list)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}
    const variant = {variant_name:'', price:'', stock:'', weight:'', variant_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to SKU mapping page
    // user click add new melaka product
    await managementInventorySkuMappingPage.addNewMelakaProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductMelakaInput();
    // select only update to melaka
    await managementInventoryAddMelakaProductPage.validateSaveOnlyToMelaka();
    // validate the product on SKU mapping
});