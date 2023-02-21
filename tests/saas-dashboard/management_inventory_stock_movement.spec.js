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
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockInPage = saasDashboard.getManagementInventoryStockInPage();
    managementInventoryStockOutPage = saasDashboard.getManagementInventoryStockOutPage();
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
});

test('Verified user click stock movement all( tags: @melaka-product-list )', async ({page})=>
{
    // saas-2126
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    // validate stock in card
    // validate stock out card
    // validate popup import data and search
});

test('Verified user see stock movement specific product( tags: @melaka-product-list )', async ({page})=>
{
    // saas-2126
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    // validate stock in card
    // validate stock out card
    // validate popup import data and search
});

test('Validate stock movement for stock out barang rusak atau hilang( tags: @melaka-product-list )', async ({page})=>
{
    // saas-2126
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    // validate stock in card
    // validate stock out card
    // validate popup import data and search
});

test('Validate stock movement for stock in pembelian product with variant( tags: @melaka-product-list )', async ({page})=>
{
    // saas-2126
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    // validate stock in card
    // validate stock out card
    // validate popup import data and search
});

test('Validate stock movement for stock out barang rusak atau hilang product with variant( tags: @melaka-product-list )', async ({page})=>
{
    // saas-2126
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock movement page
    // validate stock in card
    // validate stock out card
    // validate popup import data and search
});
