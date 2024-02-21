const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { InventoryProductPage } = require('../../pages/saas-dashboard/Inventory_ProductPage');
let env = process.env.ENV;
let saaSDashboard, landingPage, homePage, loginPage, editProfilePage, editProfileChangeEmailPage, editProfileChangePasswordPage,
productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockOutPage, managementInventoryStockMovementPage,
detailEventPage, inventoryProductPage, inventoryProductAddProductPage, mailtrapPage

test.describe.configure({ mode: 'parallel' });

// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
// serial
// dekstop only
//@e2e_inventory_product_list_dekstop_staging_smoke_serial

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
    mailtrapPage = saaSDashboard.getMailtrapPage();
});

test('Verified user validate product list page - validate product not have any marketplace channel (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that only have shopee shop channel (tags:@test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto shopee 231001', product_sku:'SP2301'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that only have tokopedia shop channel (tags:@test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto tokped 03', product_sku:'ATP003'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that have tokopedia and shopee shop channel (tags:@test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto multi ended 02', product_sku:'AME02'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('tokopedia');
    await inventoryProductPage.validateProductShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that only have tiktok shop channel (tags: @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('tiktok');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
});

test('Verified user validate product list page - validate product that have shopee, tokopedia and tiktok shop channel (tags: @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('tiktok');
    await inventoryProductPage.validateProductShopChannel('tokopedia');
    await inventoryProductPage.validateProductShopChannel('shopee');
});

test('Verified user validate product list page - validate product that only have melaka market shop channel (tags:@test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {name:'auto mainan kapal 2409002', product_sku:'AUT-Z-74920'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline');
    await inventoryProductPage.validateProductShopChannel('melakamarket'); 
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
});

test('Verified user attach product - validate attach pop up (tags:@not-done @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'', product_sku:''}
    const product_var = {name:'', product_sku:''}
    

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_var);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // validate attach popup
    // validate attach popup and select
    // validate attach cancel
    // validate reopen product attach
});

test('Verified user validate problematic variant - user cant attach problematic variant product (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @test-done @nightly-product-paralel @smoke-test-product-paralel @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {name:'chino party 20230524', product_sku:'CHI-Z-09460'}

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product);
    // validate add melaka product form
    await inventoryProductPage.validateProblematicVariant(product);
});

test('Verified user attach product melaka market - product non variant with product variant (tags:@serial-test-done @smoke-test-product-serial @nightly-product-serial @serial @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product_non = {name:'auto attach kapal 250923002', product_sku:'AUT-Z-90547'}
    const product_var = {name:'auto attach boneka 250923003', product_sku:'AUT-Z-89800'}
    const shop = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_non);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_var);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_non);
    await inventoryProductPage.validateProductShopChannel('melakamarket'); 
});

test('Verified user attach product melaka market - product variant with product non variant (tags: @serial-test-done @smoke-test-product-serial @nightly-product-serial @serial @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product_non = {name:'auto attach boneka 250923003', product_sku:'AUT-Z-90547'}
    const product_var = {name:'auto attach boneka 250923003', product_sku:'AUT-Z-89800'}
    const shop = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_var);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_non);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_var);
    await inventoryProductPage.validateProductShopChannel('melakamarket'); 
});

test('Verified user attach product tokopedia - product non variant with product variant (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @serial-test-done @smoke-test-product-serial @nightly-product-serial @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'auto topeng 270923002 attach', product_sku:'AUT-Z-47899'}
    const product_var = {name:'auto kapal mainan 270923001 attach', product_sku:'AUT-Z-91047'}
    const shop = 'SellerAPI-SaaS Staging';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_non);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_var);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_non);
    await inventoryProductPage.validateProductShopChannel('tokopedia'); 
});

test('Verified user attach product tokopedia - product variant with product non variant (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @serial-test-done @smoke-test-product-serial @nightly-product-serial @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'auto kapal mainan 270923001 attach', product_sku:'AUT-Z-47899'}
    const product_var = {name:'auto kapal mainan 270923001 attach', product_sku:'AUT-Z-91047'}
    const shop = 'SellerAPI-SaaS Staging';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_var);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_non);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_var);
    await inventoryProductPage.validateProductShopChannel('tokopedia'); 
});

test('Verified user attach product shopee - product non variant with product variant (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @serial-test-done @smoke-test-product-serial @nightly-product-serial @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'auto kapal air mainan 270923004 attach', product_sku:'AUT-Z-88221'}
    const product_var = {name:'auto truk mainan 270923003 attach', product_sku:'AUT-Z-82100'}
    const shop = 'Hype 13';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionVoucherAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_non);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_var);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_non);
    await inventoryProductPage.validateProductShopChannel('shopee'); 
});

test('Verified user attach product shopee - product variant with product non variant (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial  @serial-test-done @smoke-test-product-serial @nightly-product-serial @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'auto truk mainan 270923003 attach', product_sku:'AUT-Z-88221'}
    const product_var = {name:'auto truk mainan 270923003 attach', product_sku:'AUT-Z-82100'}
    const shop = 'Hype 13';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionVoucherAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_var);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_non);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_var);
    await inventoryProductPage.validateProductShopChannel('shopee'); 
});

test.skip('Verified user attach product tiktok - product non variant with product variant (tags:@tiktok-test-done @serial-test-done @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'', product_sku:''}
    const product_var = {name:'', product_sku:''}
    const shop = '';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_non);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_var);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_non);
    await inventoryProductPage.validateProductShopChannel('tiktok'); 
});

test.skip('Verified user attach product tiktok - product variant with product non variant (tags:@tiktok-test-done @serial-test-done @serial @inventory-product @product-list)', async ({page})=>
{
    const product_non = {name:'', product_sku:''}
    const product_var = {name:'', product_sku:''}
    const shop = '';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product_var);
    // validate add melaka product form
    await inventoryProductPage.accessAttach();
    // attach product
    await inventoryProductPage.attachProduct(shop, product_non);
    // validate attached master product
    await inventoryProductPage.searchProductBySku(product_var);
    await inventoryProductPage.validateProductShopChannel('tiktok'); 
});

test('[Defect - SAAS-12212] Go to product list page with unverified user ( tags: @nightly-product-paralel)', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

// test is deprecated, unverified no longer can acccess melaka feature
test('[Splitted] Go to product list page with unverified user ( tags: )', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToProductListSubmenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('User validate filter by tokopedia and validate reset filter (tags:@nightly-product-paralel @smoke-test-product-paralel @filter-product @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('tokopedia', tokopedia);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('tokopedia');
    // search product should not found
    await inventoryProductPage.validateSearchNotFound(product)
    await inventoryProductPage.validateResetFilter();
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('User validate filter by shopee (tags:@nightly-product-paralel @smoke-test-product-paralel @filter-product @inventory-product @product-list)', async ({page})=>
{
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('shopee', shopee);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('shopee');
});

test('User validate filter by tiktok (tags:@nightly-product-paralel @smoke-test-product-paralel @filter-product @inventory-product @product-list)', async ({page})=>
{
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('tiktok', tiktok);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('tiktok');
});

test('User validate filter by melaka market (tags:@nightly-product-paralel @smoke-test-product-paralel @filter-product @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('melakamarket', melakamarket);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('melakamarket');
});

test('Verified user attach product tokopedia with problematic variant - validate attach button is disabled (tags: @nightly-product-paralel @smoke-test-product-paralel @serial-test-done @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'auto boneka problematic variant 051023001', product_sku:'AUT-Z-06571'}
    const shop = 'SellerAPI-SaaS Staging';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user 
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to add product page
    await inventoryProductPage.searchProductBySku(product);
    // validate add melaka product form
    await inventoryProductPage.validateProblematicVariant(product);
    
});

test('Verified user validate export product on product page (tags:@nightly-integration-gudang-paralel @smoke-integration-gudang-paralel @gudang-io-integration)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to export page
    await inventoryProductPage.accessExport();
    await inventoryProductPage.validateExportSelection();
});

test('Verified user validate export using filter tokopedia (tags:@nightly-integration-gudang-paralel @smoke-integration-gudang-paralel @gudang-io-integration)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // filter
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('tokopedia', tokopedia);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('tokopedia');
    await inventoryProductPage.validateTotalProductListExport();
});

test('Verified user validate export using filter shopee (tags:@nightly-integration-gudang-paralel @smoke-integration-gudang-paralel @gudang-io-integration)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // filter
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('shopee', shopee);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('shopee');
    await inventoryProductPage.validateTotalProductListExport();
    
});

test('Verified user validate export using filter tiktok (tags:@nightly-integration-gudang-paralel @smoke-integration-gudang-paralel @gudang-io-integration)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // filter
    await inventoryProductPage.accessFilter();
    // validate add melaka product form
    await inventoryProductPage.selectChannelFilter('tiktok', tiktok);
    await inventoryProductPage.submitFilter();
    // validate filter result
    await inventoryProductPage.validateFilterChannel('tiktok');
    await inventoryProductPage.validateTotalProductListExport();
    
});

test('Verified user validate export using search not found (tags:@nightly-integration-gudang-paralel @smoke-integration-gudang-paralel @gudang-io-integration)', async ({page})=>
{
    const product = {name:'xxxx', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await inventoryProductPage.searchProductNotFound(product);
    await inventoryProductPage.validateSearchNotFound(product)
    // validate export with no product
    await inventoryProductPage.validateTotalProductListExport();
    await inventoryProductPage.validateExportNoProduct();
});

test('Verified user validate export using search selected product (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @nightly-integration-gudang-paralel @smoke-integration-gudang-paralel @gudang-io-integration)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateTotalProductListExport();
});

test('Verified user success add new product using import product (tags: @gudang-io-integration)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}
    const shopee = 'Adii Shop';
    const tokopedia = 'SellerAPI-SaaS Staging';
    const tiktok = 'hypetest50';
    const melakamarket = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    
});

test('Verified user success edit stock product using import product (tags:@nightly-integration-gudang-serial @smoke-integration-gudang-serial @gudang-io-integration)', async ({page})=>
{
    const path = './utils/source-files/product_success_update.xlsx';
    const filename = 'product_success_update.xlsx';
    const status = 'Berhasil';
    const subject_email = 'akuna@mail.com';
    const acc_name = 'Akun A';

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access upload product
    await inventoryProductPage.accessImportProduct();
    await inventoryProductPage.validateUploadProduct(path, filename);
    await inventoryProductPage.validateImportOnProgress();
    // [WIP] - missing test-id
    await mailtrapPage.verifyImportProduct(status,subject_email,acc_name,filename);
});

test('Verified user partial success add product using import product (tags:@nightly-integration-gudang-serial @smoke-integration-gudang-serial @gudang-io-integration)', async ({page})=>
{
    const path = './utils/source-files/product_partial_failed.xlsx';
    const filename = 'product_partial_failed.xlsx';
    const status = 'Berhasil Sebagian';
    const subject_email = 'akuna@mail.com';
    const acc_name = 'Akun A';

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access upload product
    await inventoryProductPage.accessImportProduct();
    await inventoryProductPage.validateUploadProduct(path, filename);
    await inventoryProductPage.validateImportOnProgress();
    // [WIP] - missing test-id
    await mailtrapPage.verifyImportProduct(status,subject_email,acc_name,filename);
});

test('Verified user success failed add product using import product (tags: @e2e_inventory_product_list_dekstop_staging_smoke_serial @nightly-integration-gudang-serial @smoke-integration-gudang-serial @gudang-io-integration)', async ({page})=>
{
    const path = './utils/source-files/product_failed_same_sku.xlsx';
    const filename = 'product_failed_same_sku.xlsx';
    const status = 'Gagal';
    const subject_email = 'akuna@mail.com';
    const acc_name = 'Akun A';

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access upload product
    await inventoryProductPage.accessImportProduct();
    await inventoryProductPage.validateUploadProduct(path, filename);
    await inventoryProductPage.validateImportOnProgress();
    // [WIP] - missing test-id
    await mailtrapPage.verifyImportProduct(status,subject_email,acc_name,filename);
});
