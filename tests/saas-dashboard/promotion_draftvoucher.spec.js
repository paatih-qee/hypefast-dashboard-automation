const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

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

test.skip('Voucher - Delete draft voucher toko from promotion list ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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

test.skip('Voucher - Continue voucher toko with discount percentage draft from basic info page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createDraftShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Draft');
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Continue voucher toko with nominal discount draft from basic info page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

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
    await voucherBasicInfoPage.createDraftShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Draft');
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Continue voucher toko with coins cashback draft from basic info page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}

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
    await voucherBasicInfoPage.createDraftShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Draft');
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});
