const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

// Test data
const shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode()}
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

test.skip('Voucher - Create voucher toko and save to draft status from basic info page then verify the data ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Create shop voucher and save to draft from basic info page
    await voucherBasicInfoPage.createShopVoucherAndSavetoDraftStatus(shop_voucher_data);
    // Filter draft status on promotion list page
    await promotionPage.filterDraftStatus()
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion()
    
});

test.skip('Voucher - Validate blank field error on create voucher form page ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Validate error on voucher basic info page
    await voucherBasicInfoPage.validateErrorCreateVoucherOnBasicInfoPage();
});

test.skip('Voucher - Verify minimum and maximum length voucher name value ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify minimum and maximum length voucher name value
    await voucherBasicInfoPage.verifyInputMaximumLengthVoucherName();
});

test.skip('Voucher - Verify maximum length voucher code value ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify minimum and maximum length voucher code value
    await voucherBasicInfoPage.verifyMaximumLengthvoucherCode();
});

test.skip('Voucher - Select start date is greater than end date ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Select start date is greater than end date
});

test.skip('Voucher - Select start date is less than current time ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Select start date is less than current time
});

test.skip('Voucher - Validate duration period more than 90 days ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Validate duration period more than 90 days
});

test.skip('Voucher - Set display voucher early date more than start date or end date ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set display voucher early date more than start date or end date
});

test.skip('Voucher - Input discount percentage value with alfabet and special characters ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    /// Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input discount percentage value with alfabet and special characters
    await voucherBasicInfoPage.verifyInputSpecialCharacterAndAlphabetvoucherCode();
});

test.skip('Voucher - Set discount by percentage and input maximum and minimum length number ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by percentage and input maximum and minimum length number
    await voucherBasicInfoPage.verifyMaxAndMinLengthNumberDiscountPercentageField();
});

test.skip('Voucher - Set discount by percentage and input maximum discount price amount with alphabet and special characters ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by percentage and input maximum discount price amount with alphabet and special characters
    await voucherBasicInfoPage.verifyInputAlphabetAndSpecialCharacterMaximumDiscountField();
});

test.skip('Voucher - Input minimum Pembelian (Jumlah Pasti) <= Jumlah Pasti ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input minimum Pembelian (Jumlah Pasti) <= Jumlah Pasti
    await voucherBasicInfoPage.verifyInputMinimumBasketPriceLessThanFixAmountField();
});

test.skip('Voucher - Set tampilkan Voucher Lebih Awal date in product voucher and make sure default display setting radio button active is Display on all pages ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set tampilkan Voucher Lebih Awal date in product voucher and make sure default display setting radio button active is Display on all pages
});

test.skip('Voucher - Set discount by persentase and input Maksimum Jumlah Diskon amount < 1 or > 99 ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by persentase and input minimum Jumlah Diskon amount < 1
    await voucherBasicInfoPage.verifyInputMinumumOfMaximumDiscountPrice();
});

test.skip('Voucher - Set discount by persentase and input Minimum Pembelian > Maksimum Diskon ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by persentase and input Maksimum Jumlah Diskon amount < 1
    await voucherBasicInfoPage.verifyInputMaximumOfMaximumDiscountPriceMoreThanMaximumDiscountPrice();
});

test.skip('Voucher - Verify processing save as draft error when online shop and voucher name is empty ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify processing save as draft error when online shop and voucher name is empty
    await voucherBasicInfoPage.verifyProcessingSaveAsDraftErrorWhenOnlineShopAndVoucherNameIsEmpty();
});

test.skip('Voucher - Verify tooltip on setting display voucher ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify processing save as draft error when online shop and voucher name is empty
    await voucherBasicInfoPage.verifyTooltipOnSettingDisplayVoucher();
});