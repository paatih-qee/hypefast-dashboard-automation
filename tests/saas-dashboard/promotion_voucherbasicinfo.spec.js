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

test('Voucher - Verify dropdown list toko online value ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify only shopee dropdown list toko online value is enable
    await voucherBasicInfoPage.verifyOnlineShopDropdownlistValue();
});

test('Voucher - Validate blank field error on create voucher form page ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-serial )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Validate datepicker error on voucher basic info page
    await voucherBasicInfoPage.validateErrorCreateVoucherOnBasicInfoPage();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Validate datepicker error on voucher basic info page
    await voucherBasicInfoPage.validateErrorCreateVoucherOnBasicInfoPage();
});

test('Voucher - Verify minimum and maximum length voucher name value ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify minimum and maximum length voucher name value
    await voucherBasicInfoPage.verifyInputMaximumLengthVoucherName();
});

test('Voucher - Verify maximum length voucher code value ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify minimum and maximum length voucher code value
    await voucherBasicInfoPage.verifyMaximumLengthvoucherCode();
});

test.skip('Voucher - Select start date is greater than end date ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Select start date is greater than end date
});

test.skip('Voucher - Select start date is less than current time ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Select start date is less than current time
});

test.skip('Voucher - Validate duration period more than 90 days ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Validate duration period more than 90 days
});

test.skip('Voucher - Set display voucher early date more than start date or end date ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set display voucher early date more than start date or end date
});

test('Voucher - Input discount percentage value with alfabet and special characters ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    /// Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input discount percentage value with alfabet and special characters
    await voucherBasicInfoPage.verifyInputSpecialCharacterAndAlphabetvoucherCode();
});

test('Voucher - Set discount by percentage and input maximum and minimum length number ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by percentage and input maximum and minimum length number
    await voucherBasicInfoPage.verifyMaxAndMinLengthNumberDiscountPercentageField();
});

test('Voucher - Set discount by percentage and input maximum discount price amount with alphabet and special characters ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by percentage and input maximum discount price amount with alphabet and special characters
    await voucherBasicInfoPage.verifyInputAlphabetAndSpecialCharacterMaximumDiscountField();
});

test('Voucher - Input minimum Pembelian Jumlah Pasti <= Jumlah Pasti ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input minimum Pembelian (Jumlah Pasti) <= Jumlah Pasti
    await voucherBasicInfoPage.verifyInputMinimumBasketPriceLessThanFixAmountField();
});

test('Voucher - Set tampilkan Voucher Lebih Awal date in product voucher and make sure default display setting radio button active is Display on all pages ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set tampilkan Voucher Lebih Awal date in product voucher and make sure default display setting radio button active is Display on all pages
    await voucherBasicInfoPage.verifyDefaultDisplaySettingWhenSetDisplayVoucherEarly(shop_voucher_data);
});

test('Voucher - Set discount by persentase and input Maksimum Jumlah Diskon amount < 1 ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by persentase and input minimum Jumlah Diskon amount < 1
    await voucherBasicInfoPage.verifyInputMinumumOfMaximumDiscountPrice();
});

test('Voucher - Set discount by persentase and input Minimum Pembelian > Maksimum Diskon ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Set discount by persentase and input Maksimum Jumlah Diskon amount < 1
    await voucherBasicInfoPage.verifyInputMaximumOfMaximumDiscountPriceMoreThanMaximumDiscountPrice();
});

test('Voucher - Verify processing save as draft error when online shop and voucher name is empty ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify save as draft button disable when online shop and voucher name is empty
    await voucherBasicInfoPage.verifySaveAsDraftButtonDisableWhenOnlineShopAndVoucherNameIsEmpty();
});

test('Voucher - Verify tooltip on setting display voucher ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify processing save as draft error when online shop and voucher name is empty
    await voucherBasicInfoPage.verifyTooltipOnSettingDisplayVoucher();
});

test('Voucher - Verify prefix code ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Verify prefix code should be visible
    await voucherBasicInfoPage.verifyPrefixCode();
});

test('Voucher - Verify date picker validation ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-serial )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Validate datepicker error on voucher basic info page
    await voucherBasicInfoPage.verifyDatePickerValidation();
});