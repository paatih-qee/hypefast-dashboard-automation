const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { ManagementInventoryAddMelakaProductPage } = require('../../pages/saas-dashboard/ManagementInventory_AddMelakaProductPage');
const { ManagementInventorySkuMappingPage } = require('../../pages/saas-dashboard/ManagementInventory_SkuMappingPage');

let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    managementInventoryAddMelakaProductPage, managementInventorySkuMappingPage

//ada yang serial dan palarel
//prodak yang di pakai jangan di pakai test manual, biasanya prodaknya di tandai namingnya pake nama auto, di akun a dan b
//less flaky
//akun shoppe kadang ga bisa nambah prodak atau edit karena kena pinalti, untuk production
//untuk file ini semua test jalan di staging, tidak di production
// di dekstop smua
// @e2e-inventory-add-product-staging-dekstop-serial @e2e-inventory-add-product-staging-dekstop-paralel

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

test('Verified user validate add product form - wrong input (tags: @e2e-inventory-add-product-staging-dekstop-paralel @sku-done @melaka-basic-sku @basic-sku-non-create @basic-stock-smoke-parallel)', async ({page})=>
{
    const add_product = {name:'', description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}

    // saas-224
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate add melaka product form
    await managementInventoryAddMelakaProductPage.validateProductWrongInput(add_product);
});

test('[Defect SAAS-4450 , SAAS-4443 , SAAS-4444] Verified user validate add product form - wrong input (tags: @sku-done @melaka-basic-sku @basic-sku-non-create @melaka-regression-basic-stock-parallel )', async ({page})=>
{
    const add_product = {name:'', description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}

    // saas-224
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate add melaka product form
    await managementInventoryAddMelakaProductPage.validateProductWrongInputWithDefect(add_product);
});

test('Verified user validate add product with variant form - wrong input(tags: @e2e-inventory-add-product-staging-dekstop-paralel @melaka-basic-sku @basic-sku-non-create)', async ({page})=>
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
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateVariantWrongInput(product,variant);
});

test('Verified user validate add product and move to another page (tags: @sku-done @melaka-basic-sku @basic-stock-smoke-parallel)', async ({page})=>
{
    const add_product = {name:'valid product test', description:'valid description for product testing', price:'500', stock:'10', weight:'200', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateAddProductClickOtherWithoutPopup(add_product);
});

test('[Defect SAAS-4447] Verified user validate add product and move to another page (tags: @sku-done @melaka-basic-sku @melaka-regression-basic-stock-parallel )', async ({page})=>
{
    const add_product = {name:'valid product test', description:'valid description for product testing', price:'500', stock:'10', weight:'200', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateAddProductClickOther(add_product);
});

test('Verified user validate add product and click cancel (tags: @sku-done @melaka-basic-sku @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel )', async ({page})=>
{
    const add_product = {name:'valid product test', description:'valid description for product testing', price:'500', stock:'10', weight:'200', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateAddProductClickCancel(add_product);
});

test('Verified user add product only to melaka channel (tags: @e2e-inventory-add-product-staging-dekstop-serial @sku-done @melaka-product-list @melaka-regression-basic-stock-serial @management-inventory-sku-smoke-serial)', async ({page})=>
{
    const add_product = {name:'valid testing product', description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductMelakaInput(add_product);
    // select only update to melaka
    await managementInventoryAddMelakaProductPage.validateSaveOnlyToMelaka();
    // validate the product on SKU mapping
});

test('Verified user add melaka product and shopee(tags: @melaka-product-list)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}
// depricated karena shopi ada batasan nambahin prodak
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
// ada batasan buat nambahin prodak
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
// depricated udah di wakilin cases ad prodak di melakan market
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

test('Verified user melaka market add product only to melaka channel (tags: @reseller-platform-r2)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name:'valid testing product', description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
// melaka market ga di jalanin
    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await managementInventoryProductListPage.accessAddProduct();
    // validate product in sku mapping
    await managementInventoryAddMelakaProductPage.validateProductMelakaInput(add_product);
    // select only update to melaka
    await managementInventoryAddMelakaProductPage.validateSaveOnlyToMelaka();
    // validate the product on SKU mapping
});