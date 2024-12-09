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