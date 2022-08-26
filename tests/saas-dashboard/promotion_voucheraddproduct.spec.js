const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

// Test data
const product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode()}

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    mailtrapPage = saasDashboard.getMailtrapPage();
    promotionPage = saasDashboard.getPromotionPage();
    voucherBasicInfoPage = saasDashboard.getVoucherBasicInfoPage();
});

test.skip('Voucher - Create new product voucher and save to draft status from add product page then verify the data ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndClickSaveasDraft();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher without add product ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.verifyCreateProductVoucherWithoutAddProduct();
});

test.skip('Voucher - Create new product voucher with empty stock product selected ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductWithEmptyProductSelected();
});

test.skip('Voucher - Verify add multiple product ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndVerifyProductlist();
});

test.skip('Voucher - Verify delete product from list ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndVerifyProductlist();
    // Delete one product
    await voucherAddProductPage.deleteProductAndVerifyProductDeleted();
});

test.skip('Voucher - Click Isi Informasi Promosi text link from tambahkan produk page ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Click stepper 1
    await voucherAddProductPage.click_stepper_one();
    // Verify previous data still exist
    await voucherBasicInfoPage.verifyCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
});

test.skip('Voucher - Search product list based on product name ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndVerifyProductlist();
    // Search based on product in promotion
    await voucherAddProductPage.searchProductBasedOnProductName();
});
