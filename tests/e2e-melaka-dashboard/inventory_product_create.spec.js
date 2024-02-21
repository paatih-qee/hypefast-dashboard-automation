const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { InventoryProductPage } = require('../../pages/saas-dashboard/Inventory_ProductPage');
let env = process.env.ENV;
let saaSDashboard, landingPage, homePage, loginPage, editProfilePage, editProfileChangeEmailPage, editProfileChangePasswordPage,
productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockOutPage, managementInventoryStockMovementPage,
detailEventPage, inventoryProductPage, inventoryProductAddProductPage

test.describe.configure({ mode: 'parallel' });
// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
//all palarel
// dekstop only
//@e2e_inventory_product_create_dekstop_staging_smoke_paralel 

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    loginPage = saaSDashboard.getLoginPage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saaSDashboard.getChangePasswordPage();
    homePage = saaSDashboard.getHomePage();
    productListPage = saaSDashboard.getProductListPage();
    managementInventoryProductListPage = saaSDashboard.getManagementInventoryProductListPage();
    managementInventoryStockInPage = saaSDashboard.getManagementInventoryStockInPage();
    managementInventoryStockOutPage = saaSDashboard.getManagementInventoryStockOutPage();
    managementInventoryStockMovementPage = saaSDashboard.getManagementInventoryStockMovementPage();
    inventoryProductPage = saaSDashboard.getInventoryProductPage();
    inventoryProductAddProductPage = saaSDashboard.getInventoryProductAddProductPage();
    detailEventPage = saaSDashboard.getDetailEventPage();
});

test('Verified user validate add product form - wrong input (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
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
    await inventoryProductPage.accessAddNewProduct();
    // validate hint
    await inventoryProductAddProductPage.validateHintAddProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductWrongInput(add_product);
});

test('Verified user validate add product form - valid input (tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validatePopUpAddShopChannel(shopee, tokopedia, tiktok);
});

test('Verified user validate add product shop popup - cant add (tags:@test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateFormNotComplete();
});

test('Verified user validate add product with variant form - wrong input(tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const product = {name:'', description:'', price:'', stock:'', weight:'', product_sku:''}
    const variant = {name:'', description:'', price:'2000', stock:'30', weight:'', product_sku:''}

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
    await inventoryProductPage.accessAddNewProduct();
    // validate product in sku mapping
    await inventoryProductAddProductPage.validateAddVariantWrongInput(product,variant);
});

test('Verified user validate add product with variant form - tier 1 valid input(tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'30', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const variant = {name:'', description:'', price:'2000', stock:'30', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    // variant input
    await inventoryProductAddProductPage.validateVariantTier1(add_product,variant);
});

test('Verified user validate add product with variant form - tier 1 tokopedia valid input(tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'30', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const variant = {name:'', description:'', price:'2000', stock:'30', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    // variant input
    await inventoryProductAddProductPage.validateVariantTier1(add_product,variant);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tokopedia');
    await inventoryProductAddProductPage.revalidateShopSelection('tokopedia', tokopedia);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    await inventoryProductAddProductPage.validateVariantT1InitialChannelForm(add_product, variant);
});

test('Verified user validate add product with variant form - tier 1 shopee valid input(tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'30', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const variant = {name:'', description:'', price:'2000', stock:'30', weight:'', product_sku:''}

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    // variant input
    await inventoryProductAddProductPage.validateVariantTier1(add_product,variant);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('shopee');
    await inventoryProductAddProductPage.revalidateShopSelection('shopee', shopee);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateVariantT1InitialChannelForm(add_product, variant);
});

test('Verified user validate add product with variant form - tier 1 tiktok valid input(tags:@tiktok-test-done @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'30', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const variant = {name:'', description:'', price:'2000', stock:'30', weight:'', product_sku:''}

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
    await inventoryProductPage.accessAddNewProduct();
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    // variant input
    await inventoryProductAddProductPage.validateVariantTier1(add_product,variant);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tiktok');
    await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('tiktok', tiktok);
    await inventoryProductAddProductPage.validateVariantT1InitialChannelForm(add_product, variant);
});

test('Verified user validate add product with variant form - valid input(tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @inventory-product @product-crud)', async ({page})=>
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
    // validate product in sku mapping
});

test('Verified user validate add product form - close form master products (tags: @inventory-product @product-crud)', async ({page})=>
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

test('Verified user validate add product shop - validate tokopedia form (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tokopedia');
    await inventoryProductAddProductPage.revalidateShopSelection('tokopedia', tokopedia);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    await inventoryProductAddProductPage.validateHintShopForm(tokopedia);
    await inventoryProductAddProductPage.validateInitialChannelForm('tokopedia',add_product);
});

test('Verified user validate add product shop - validate shopee form (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('shopee');
    await inventoryProductAddProductPage.revalidateShopSelection('shopee', shopee);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateHintShopForm(shopee);
    await inventoryProductAddProductPage.validateInitialChannelForm('shopee', add_product);
});

test('Verified user validate add product shop - validate tiktok form (tags:@tiktok-test-done @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tiktok');
    await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('tiktok', tiktok);
    await inventoryProductAddProductPage.validateInitialChannelForm('tiktok', add_product);
});

test('Verified user validate add product shop - validate tiktok is enabled(tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @tiktok-test-done @inventory-product @product-crud )', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tiktok');
    //await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    // access to tab shop
    //await inventoryProductAddProductPage.accessShopChannelTab('tiktok', tiktok);
    //await inventoryProductAddProductPage.validateInitialChannelForm('tiktok', add_product);
});

test('Verified user validate add product shop - validate melaka market form (tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('melaka');
    await inventoryProductAddProductPage.revalidateShopSelection('melaka', melakamarket);
    // access to tab shop
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    await inventoryProductAddProductPage.validateHintShopForm(melakamarket);
    await inventoryProductAddProductPage.validateInitialChannelForm('melaka', add_product);
});

test('Verified user validate add product shop - validate delete tokopedia form (tags:@nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tokopedia');
    await inventoryProductAddProductPage.revalidateShopSelection('tokopedia', tokopedia);
    // delete tokopedia shop
    await inventoryProductAddProductPage.deleteShopChannelTab('tokopedia');
});

test('Verified user validate add product shop - validate delete shopee form (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('shopee');
    await inventoryProductAddProductPage.revalidateShopSelection('shopee', shopee);
    // delete shopee shope tab
    await inventoryProductAddProductPage.deleteShopChannelTab('shopee');
});

test('Verified user validate add product shop - validate delete tiktok form (tags:@tiktok @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tiktok');
    await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    // delete tiktok shop tab
    await inventoryProductAddProductPage.deleteShopChannelTab('tiktok');
});

test('Verified user validate add product shop - validate delete melaka market form (tags:@nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: await randomizer.RandomProductName() , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductMelakaInput(add_product);
    await inventoryProductAddProductPage.getProductValue(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('melaka');
    await inventoryProductAddProductPage.revalidateShopSelection('melaka', melakamarket);
    // delete tiktok shop tab
    await inventoryProductAddProductPage.deleteShopChannelTab('melaka');
});

test('Verified user validate edit product shop - validate edit tokopedia form (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto tokped ended 01' , description:'', price:'', stock:'', weight:'', product_sku:'ATE01', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    await inventoryProductAddProductPage.validateReEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('[BUG - SAAS-13646] Verified user validate edit product shop - validate edit shopee form (tags: @test-done @nightly-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto shopee ended 02' , description:'', price:'', stock:'', weight:'', product_sku:'ASE02', min_purchase:''}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateReEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('[Splitted] Verified user validate edit product shop - validate edit shopee form (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud )', async ({page})=>
{
    const add_product = {name: 'Auto shopee 221002' , description:'', price:'', stock:'', weight:'', product_sku:'SP221002', min_purchase:''}
    const shopee = 'Hype 13';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionVoucherAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateReEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('Verified user validate edit product shop - validate edit tiktok form (tags:@tiktok-test-done @inventory-product @product-crud)', async ({page})=>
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
});

test('Verified user validate edit product shop - validate edit melaka market form (tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'auto mainan kapal 2409002' , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'AUT-Z-74920', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditMMShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    await inventoryProductAddProductPage.validateReEditMMShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('Verified user validate edit product variant shop - validate edit tokopedia form (tags: @not-done :@inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto tokped ended 01' , description:'', price:'', stock:'', weight:'', product_sku:'ATE01', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    await inventoryProductAddProductPage.validateReEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('Verified user validate edit product variant shop - validate edit shopee form (tags:@not-done @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto shopee ended 02' , description:'', price:'', stock:'', weight:'', product_sku:'ASE02', min_purchase:''}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateReEditShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('Verified user validate edit product variant shop - validate edit tiktok form (tags:@not-done @inventory-product @product-crud)', async ({page})=>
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
});

test('Verified user validate edit product variant shop - validate edit melaka market form (tags:@not-done @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'auto mainan kapal 2409002' , description:'valid description for product', price:'500', stock:'10', weight:'200', product_sku:'AUT-Z-74920', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateEditMMShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    await inventoryProductAddProductPage.validateReEditMMShopTabForm(add_product);
    // validate it redirect to product list page
    await inventoryProductPage.validateProductListInitialState();
    await inventoryProductPage.searchProductBySku(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // validate after re-edit
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    await inventoryProductAddProductPage.validateAfterReEditShopTabForm(add_product);
});

test('Verified user validate edit product - add and remove tokopedia form (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'auto remove product 031023001' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-09614', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tokopedia');
    await inventoryProductAddProductPage.revalidateShopSelection('tokopedia', tokopedia);
    await inventoryProductAddProductPage.deleteShopChannelTab('tokopedia');
});

test('[Defect] SAAS-11234 - Verified user validate edit product - add and remove shopee form (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'auto remove product 031023001' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-09614', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('shopee');
    await inventoryProductAddProductPage.revalidateShopSelection('shopee', shopee);
    await inventoryProductAddProductPage.deleteShopChannelTab('shopee');
});

test('Verified user validate edit product - add and remove tiktok form (tags: @tiktok @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'auto remove product 031023001' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-09614', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page 
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('tiktok');
    await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    await inventoryProductAddProductPage.deleteShopChannelTab('tiktok');
});

test('[Defect] SAAS-11234 - Verified user validate edit product - add and remove melaka market form (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'auto remove product mm 031023002' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-53442', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    await inventoryProductAddProductPage.validateSelectShopChannel('melaka');
    await inventoryProductAddProductPage.revalidateShopSelection('melaka', melakamarket);
    await inventoryProductAddProductPage.deleteShopChannelTab('melaka');
});

test('Verified user validate detach product - validate detach tokopedia form popup(tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'auto detach topeng 031023007' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-35228', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.revalidateShopSelection('tokopedia', tokopedia);
    await inventoryProductAddProductPage.detachShopChannelTab(add_product);
    // confirm detach and validate detach
    //await inventoryProductAddProductPage.validateDetachSuccess();
});

test('Verified user validate detach product - validate detach shopee form popup(tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'auto detach kapal 031023008' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-49985', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.revalidateShopSelection('shopee', shopee);
    await inventoryProductAddProductPage.detachShopChannelTab(add_product);
    // confirm detach and validate detach
    // await inventoryProductAddProductPage.validateDetachSuccess();
});

test('Verified user validate detach product - validate detach tiktok form popup(tags: @tiktok @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: '' , description:'', price:'', stock:'', weight:'', product_sku:'', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    await inventoryProductAddProductPage.detachShopChannelTab(add_product);
    // confirm detach and validate detach
    // await inventoryProductAddProductPage.validateDetachSuccess();
});

test('Verified user validate detach product - validate detach melaka market form popup(tags:@nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'auto truk detach 0310123005' , description:'', price:'', stock:'', weight:'', product_sku:'AUT-Z-93560', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditMMProduct(add_product);
    // access to popup add product shop channel
    await inventoryProductAddProductPage.revalidateShopSelection('melaka', melakamarket);
    await inventoryProductAddProductPage.detachShopChannelTab(add_product);
    // confirm detach and validate detach
    // await inventoryProductAddProductPage.validateDetachSuccess();
});

test('Verified user validate edit tokopedia product - validate user delete tokopedia from seller center (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto tokped ended 01' , description:'', price:'', stock:'', weight:'', product_sku:'ATE01', min_purchase:''}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
   // await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    //await inventoryProductAddProductPage.validateSelectShopChannel('tokopedia');
    await inventoryProductAddProductPage.revalidateShopSelection('tokopedia', tokopedia);
    await inventoryProductAddProductPage.deleteCreatedShopChannelTab('tokopedia', add_product);
});

test('Verified user validate edit shopee product - validate user delete shopee from seller center (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: '251001 shopee product' , description:'', price:'', stock:'', weight:'', product_sku:'SPT2501', min_purchase:''}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to popup add product shop channel
   // await inventoryProductAddProductPage.accessPopUpAddShopChannel();
    //await inventoryProductAddProductPage.validateSelectShopChannel('tokopedia');
    await inventoryProductAddProductPage.revalidateShopSelection('shopee', shopee);
    await inventoryProductAddProductPage.deleteCreatedShopChannelTab('shopee', add_product);
});

test('Verified user validate edit tiktok product - validate user delete tiktok from seller center (tags:@tiktok @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: '' , description:'', price:'', stock:'', weight:'', product_sku:'', min_purchase:''}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    await inventoryProductAddProductPage.revalidateShopSelection('tiktok', tiktok);
    await inventoryProductAddProductPage.deleteCreatedShopChannelTab('tiktok', add_product);
});

test('Verified user validate edit melaka market product - validate user delete melaka market from seller center (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'auto boneka bear 220923005' , description:'', price:'', stock:'', weight:'', product_sku:'BON-Z-29664', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    await inventoryProductAddProductPage.revalidateShopSelection('melaka', melakamarket);
    await inventoryProductAddProductPage.deleteCreatedShopChannelTab('melaka', add_product);
});

test('Verified user validate hint product shop - validate hint and product link tokopedia (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'auto new tokped 01020623' , description:'', price:'', stock:'', weight:'', product_sku:'ant020601', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const product_link = '';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('tokopedia', tokopedia);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateHintShopForm(tokopedia);
    await inventoryProductAddProductPage.validateProductLink(product_link);
});

test('Verified user validate hint product shop - validate hint and product link shopee (tags: @e2e_inventory_product_create_dekstop_staging_smoke_paralel @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto shopee ended 01' , description:'', price:'', stock:'', weight:'', product_sku:'ASE01', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const product_link = '';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('shopee', shopee);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateHintShopForm(shopee);
    await inventoryProductAddProductPage.validateProductLink(product_link);
});

test('Verified user validate hint product shop - validate hint and product link tiktok (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const add_product = {name: 'Auto charger HP tiktok A usb' , description:'', price:'', stock:'', weight:'', product_sku:'TIKTOK-CHARGER-A', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const product_link = '';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('tiktok', tiktok);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateHintShopForm(tiktok);
    await inventoryProductAddProductPage.validateProductLink(product_link);
});

test('Verified user validate hint product shop - validate hint and product link melaka market (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'auto melaka market 090501' , description:'', price:'', stock:'', weight:'', product_sku:'amm-090501-s', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';
    const product_link = '';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateHintShopForm(melakamarket);
    await inventoryProductAddProductPage.validateProductLink(product_link);
});

test('Verified user validate hint product shop - validate hint for problematic product (tags: @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-crud)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const add_product = {name: 'chino party 20230524' , description:'', price:'', stock:'', weight:'', product_sku:'CHI-Z-09460', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';
    const product_link = '';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // search for selected product by name / sku
    await inventoryProductPage.searchProductByName(add_product);
    await inventoryProductPage.accessEditProduct(add_product);
    // access to shop channel tab
    await inventoryProductAddProductPage.accessShopChannelTab('melaka', melakamarket);
    // validate initial value edit shop tab
    await inventoryProductAddProductPage.validateHintShopForm(melakamarket);
    await inventoryProductAddProductPage.validateProblematicHint();
});

test('function test new page add product (tags: @test-new-function)', async ({page})=>
{
    const add_product = {name: 'Auto charger HP tiktok A usb' , description:'', price:'', stock:'', weight:'', product_sku:'TIKTOK-CHARGER-A', min_purchase:'1'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const product_link = '';

    // saas-224 , saas-3988 , saas-3989
    // Go to login page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access add product
    await inventoryProductPage.accessAddNewProduct();
    await inventoryProductAddProductPage.validateInitialStockTreshold();
    await inventoryProductAddProductPage.validateStockTresholdInput();
    await inventoryProductAddProductPage.validateInputBpom();
    await inventoryProductAddProductPage.validateInputSni();
});

test('[Mobile] Verified user validate add product form using mobile view - wrong input (tags: @mobile-nightly-product-paralel @mobile-smoke-test-product-paralel)', async ({page})=>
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
    await inventoryProductPage.accessAddNewProduct();
    // validate add melaka product form
    await inventoryProductAddProductPage.validateAddProductWrongInput(add_product);
});