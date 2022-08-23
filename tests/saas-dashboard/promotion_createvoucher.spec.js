const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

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
    voucherAddProductPage = saasDashboard.getVoucherAddProductPage();
    voucherPreviewPage = saasDashboard.getVoucherPreviewPage();
});

test.skip('Voucher - Create new shop voucher with discount by percentage and set amount for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with discount by percentage and no limit for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with discount & by fix amount ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyFixAmount();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with coins cashback by percentage and set amount for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with coins cashback by percentage and no limit for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with display voucher early ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDisplayVoucherEarly();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDisplayVoucherEarly();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with general display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopWithGeneralDisplayVoucherPage();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopWithGeneralDisplayVoucherPage();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with private display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithPrivateDisplayVoucherPage();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithPrivateDisplayVoucherPage();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with spesific channel display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithSpesificChannelDislpayVoucherPage();
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithSpesificChannelDislpayVoucherPage();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new shop voucher with same voucher code ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createVoucherTokoWithDiscountbyPersentaseAndTanpaBatasMaksimalJumlahDiskon();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createVoucherTokoWithDiscountbyPersentaseAndTanpaBatasMaksimalJumlahDiskon();
    // Verify basic info data on preview page
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});
