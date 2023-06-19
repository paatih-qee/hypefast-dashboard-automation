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
    detailPromoLaporan = saasDashboard.getDetailPromotionLaporan();
    detailPromoProduct = saasDashboard.getDetailPromotionProduct();
});

test('Bug SAAS-3960 - Voucher - Create new shop voucher with discount by percentage and set amount for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher @melaka-promotion-production)', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.newViewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with discount by percentage and no limit for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with discount & by fix amount and check success email notification ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name: await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan', markeplace_name:'SHOPEE'}
    const subject_email = "[Melaka] " + await shop_voucher_data.markeplace_name + " - Promosi " + '"' +await shop_voucher_data.promotion_name + '"' +" selesai diproses!";

    // Go to login page from landing page
    test.slow();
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // Check email create voucher success notification
    await mailtrapPage.verifyPromotionCreation(subject_email, shop_voucher_data, 'Berhasil');
    // Go to login page
    await loginPage.goToLoginPage();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherDiscountFixAmount(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with coins cashback by percentage and set amount for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with coins cashback by percentage and no limit for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with display voucher early ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', promotion_display_voucher_early:'', nominal_reward:'10000', maximum_discount_price:'-', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDisplayVoucherEarly(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDisplayVoucherEarly(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherWithDisplayVoucherEarly(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with general display voucher page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopWithGeneralDisplayVoucherPage(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopWithGeneralDisplayVoucherPage(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new shop voucher with private display voucher page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Privat', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithPrivateDisplayVoucherPage(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithPrivateDisplayVoucherPage(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details ikhtisar & grafik
   // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

/*test.skip('Voucher - Create new shop voucher with spesific channel display voucher page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'-', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Spesifik Channel', voucher_type:'Diskon', reward_type:'Persentase', shopee_channel:['Shopee Feed', 'Shopee Live']}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithSpesificChannelDislpayVoucherPage(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithSpesificChannelDislpayVoucherPage(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});*/

test('Bug SAAS-3999 - Voucher - Create new shop voucher with same voucher code ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    const subject_email = "Melaka " + await shop_voucher_data.markeplace_name + " promosi " + await shop_voucher_data.promotion_name;

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion1
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // Check email create voucher success notification
    // await mailtrapPage.verifyPromotionCreation(subject_email, shop_voucher_data, 'Berhasil');
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify error duplicate voucher code
    await voucherPreviewPage.duplicateVoucherCodeError();
    // Check email create voucher failed notification
    // await mailtrapPage.verifyPromotionCreation(subject_email, shop_voucher_data, 'Gagal');
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Create new product voucher with discount by percentage and set amount for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-promotion-production)', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with discount by percentage and no limit for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with discount & by fix amount and check success email notification ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan',markeplace_name:'SHOPEE'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    const subject_email = "[Melaka] " + await product_voucher_data.markeplace_name + " - Promosi " + '"' +await product_voucher_data.promotion_name + '"' +" selesai diproses!";

    // Go to login page from landing page
    test.slow();
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Check email create voucher success notification
    await mailtrapPage.verifyPromotionCreation(subject_email, product_voucher_data, 'Berhasil');
    // Go to login page
    await loginPage.goToLoginPage();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherDiscountFixAmount(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with coins cashback by percentage and set amount for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with coins cashback by percentage and no limit for maximum discount price ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with display voucher early ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', promotion_display_voucher_early:'', nominal_reward:'10000', maximum_discount_price:'-', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDisplayVoucherEarly(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDisplayVoucherEarly(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherWithDisplayVoucherEarly(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with general display voucher page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithGeneralDisplayVoucherPage(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithGeneralDisplayVoucherPage(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Create new product voucher with private display voucher page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Privat', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithPrivateDisplayVoucherPage(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithPrivateDisplayVoucherPage(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

/*test.skip('Voucher - Create new product voucher with spesific channel display voucher page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'-', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Spesifik Channel', voucher_type:'Diskon', reward_type:'Persentase', shopee_channel:['Shopee Feed', 'Shopee Live']}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithSpesificChannelDislpayVoucherPage(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithSpesificChannelDislpayVoucherPage(product_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
    // View details ikhtisar & grafik
    // await detailPromoLaporan.validateNoIkhtisarData(); #deprioritized after mvp released
    // await detailPromoLaporan.validateNoGraphicData(); #deprioritized after mvp released
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});*/

test('Bug SAAS-3999 - Voucher - Create new product voucher with same voucher code ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    const subject_email = "Melaka " + await product_voucher_data.markeplace_name + " promosi " + await product_voucher_data.promotion_name;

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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(product_voucher_data, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Check email create voucher success notification
    // await mailtrapPage.verifyPromotionCreation(subject_email, shop_voucher_data, 'Berhasil');
    // Filter dijadwalkan promotion
    // await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    // await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Select my promotion menu
    // await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify error duplicate voucher code
    await voucherPreviewPage.duplicateVoucherCodeError();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Check email create voucher success notification
    // await mailtrapPage.verifyPromotionCreation(subject_email, shop_voucher_data, 'Gagal');
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});
