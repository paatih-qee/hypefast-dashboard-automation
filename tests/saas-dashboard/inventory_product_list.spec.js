const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { InventoryProductPage } = require('../../pages/saas-dashboard/Inventory_ProductPage');
let env = process.env.ENV;
let saaSDashboard, landingPage, homePage, loginPage, editProfilePage, editProfileChangeEmailPage, editProfileChangePasswordPage,
productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockOutPage, managementInventoryStockMovementPage,
detailEventPage, inventoryProductPage, inventoryProductAddProductPage

test.describe.configure({ mode: 'parallel' });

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

test('Verified user validate aproduct list page - validate product not have any marketplace channel (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'auto product without variant 250923001', description:'valid description for product', product_sku:'AUT-Z-93080'}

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
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that only have shopee shop channel (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto shopee 231001', product_sku:'SP2301'}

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
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that only have tokopedia shop channel (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto tokped 03', product_sku:'ATP003'}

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
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('tokopedia');
    await inventoryProductPage.validateProductNoShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that have tokopedia and shopee shop channel (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto multi ended 02', product_sku:'AME02'}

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
    await inventoryProductPage.searchProductByName(product);
    // validate add melaka product form
    await inventoryProductPage.validateProductWithoutVariant(product);
    await inventoryProductPage.validateProductShopChannel('offline'); 
    await inventoryProductPage.validateProductShopChannel('tokopedia');
    await inventoryProductPage.validateProductShopChannel('shopee');
    await inventoryProductPage.validateProductNoShopChannel('tiktok');
});

test('Verified user validate product list page - validate product that only have tiktok shop channel (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const product = {name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A'}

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
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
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

test('Verified user validate product list page - validate product that only have melaka market shop channel (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {name:'auto mainan kapal 2409002', product_sku:'AUT-Z-74920'}

    // saas-224
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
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

test('Verified user validate problematic variant - user cant attach problematic variant product (tags:@test-done @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {name:'mainan kapal 220923004', product_sku:'MAI-Z-63911'}

    // saas-224
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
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

test('Verified user attach product melaka market - product non variant with product variant (tags:@serial-test-done @serial @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product_non = {name:'auto attach kapal 250923002', product_sku:'AUT-Z-90547'}
    const product_var = {name:'auto attach boneka 250923003', product_sku:'AUT-Z-89800'}
    const shop = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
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

test('Verified user attach product melaka market - product variant with product non variant (tags:@serial-test-done @serial @inventory-product @product-list)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product_non = {name:'auto attach boneka 250923003', product_sku:'AUT-Z-90547'}
    const product_var = {name:'auto attach boneka 250923003', product_sku:'AUT-Z-89800'}
    const shop = 'Roughneck';

    // saas-224
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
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