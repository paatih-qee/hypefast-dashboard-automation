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

test('Voucher - Delete draft voucher toko from promotion list ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Draft'}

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
    // Create shop voucher and save to draft from basic info page
    await voucherBasicInfoPage.createShopVoucherAndSavetoDraftStatus(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Continue voucher toko with discount percentage draft from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher))', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'5000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', marketplace_name:'Shopee', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createDraftShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Continue voucher toko with nominal discount draft from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', marketplace_name:'Shopee', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    await voucherBasicInfoPage.createDraftShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherDiscountFixAmount(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Continue voucher toko with coins cashback draft from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher))', async ({page})=>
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
    await voucherBasicInfoPage.createDraftShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Continue voucher toko with blank mandatory field from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher))', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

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
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createVoucherDraftByFillingInHalfTheRequiredData(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify basic info error data basic info
    await voucherBasicInfoPage.verifyErrorCreateVoucherDraftByFillingInHalfTheRequiredData(shop_voucher_data);
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Create draft voucher toko for back date when verify period time field from basic info page ( tags: @melaka-voucher @melaka-create-voucher-non-trx @test-precondition )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'Draft shop voucher backdate', voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', marketplace_name:'Shopee', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    await voucherBasicInfoPage.createDraftVoucherForVerifyErrrorBackdate(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
});

test('Voucher - Continue draft from promotion voucher toko and verify back date field on basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'Draft shop voucher backdate', voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', marketplace_name:'Shopee', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Draft');
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyBackdateErrorPeriodTime();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Bug SAAS-3999 - Voucher - Verify error duplicate voucher code from draft entry point on voucher toko ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher))', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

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
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createDraftVoucherDuplicateVoucherCode(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify duplicate voucher code error
    await voucherPreviewPage.draftDuplicateVoucherCodeError();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Continue voucher produk with discount percentage draft from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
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
   await voucherBasicInfoPage.createProductVoucherDraftWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
   // Filter draft promotion
   await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Verify data on promotion list page
   await promotionPage.verifySinglePromotionData(product_voucher_data);
   // Click continue draft button
   await promotionPage.clickLanjutkanDraft();
   // Verify the data that the user has input is exist and correct
   await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
   // Add product in promotion
   await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
   // Verify basic info data on preview page
   await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
   // Filter scheduled promotion after create promotion
   await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Verify data on promotion list page
   await promotionPage.verifySinglePromotionData(product_voucher_data);
   // See details promotion
   await promotionPage.clickLihatDetail();
   // View details promotion basic info
   await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
   // View details promotion product list
   await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
   // access to promotion online store menu
   await homePage.goToPromotionOnlineStoreMenu();
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Delete voucher on promotion list page
   await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Continue voucher produk with nominal discount draft from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher))', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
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
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createDraftProductVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(product_voucher_data, first_product_data, second_product_data);
    // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherDiscountFixAmount(product_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Continue voucher produk with coins cashback draft from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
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
    await voucherBasicInfoPage.createDraftProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(product_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Continue voucher produk draft from add product page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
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
    await voucherBasicInfoPage.createDraftProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPriceAndClickLanjutkan(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickSaveAsDraftButton(first_product_data, second_product_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Verify the product that the user has add is exist and correct
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionVoucherCashback(product_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Voucher - Continue voucher produk with blank mandatory field from basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createVoucherDraftByFillingInHalfTheRequiredData(product_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify basic info error data basic info
    await voucherBasicInfoPage.verifyErrorCreateVoucherDraftByFillingInHalfTheRequiredData(product_voucher_data);
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Voucher - Continue voucher produk draft from add product page then user click continue button without add product ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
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
    await voucherBasicInfoPage.createDraftProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPriceAndClickLanjutkan(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickSaveAsDraftButton(first_product_data, second_product_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Delete product an click continue button
    await voucherAddProductPage.deleteAllProduct();
    // Verify lanjutkan button disable
    await voucherAddProductPage.verifyCreateProductVoucherWithoutAddProduct();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Voucher - Delete draft voucher produk from promotion list ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Create shop voucher and save to draft from basic info page
    await voucherBasicInfoPage.createProductVoucherAndSavetoDraftStatus(product_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Voucher - Create draft voucher produk for back date when verify period time field from basic info page ( tags: @melaka-voucher @melaka-create-voucher-non-trx @test-precondition )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'Draft produk voucher backdate', voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    await voucherBasicInfoPage.createDraftVoucherForVerifyErrrorBackdate(product_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(product_voucher_data)
});

test('Voucher - Continue draft from promotion voucher produk and verify back date field on basic info page ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'Draft produk voucher backdate', voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyBackdateErrorPeriodTime();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Voucher - Verify error duplicate voucher code from draft entry point on voucher produk ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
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
    // Input basic info and click draft button on basic info page
    await voucherBasicInfoPage.createDraftVoucherDuplicateVoucherCode(product_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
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
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyDataCreateDraftVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify duplicate voucher code error
    await voucherPreviewPage.draftDuplicateVoucherCodeError();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Voucher - Fill half mandatory field then save as draft and continue create shop voucher ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher))', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'5000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', marketplace_name:'Shopee', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    // Input half mandatory field and click draft button on basic info page
    await voucherBasicInfoPage.fillHalfMandatoryFieldAndSaveAsDraftShopVoucher(shop_voucher_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Click continue draft button
    await promotionPage.clickLanjutkanDraft();
    // Verify the data that the user has input is exist and correct
    await voucherBasicInfoPage.verifyFillHalfMandatoryFieldAndFillAllMandatoryField(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data);
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Fill half mandatory field then save as draft and continue create product voucher ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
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
   await voucherBasicInfoPage.verifyFillHalfMandatoryFieldAndFillAllMandatoryFieldProductVoucher(product_voucher_data);
   // Filter draft promotion
   await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Verify data on promotion list page
   await promotionPage.verifySinglePromotionData(product_voucher_data);
   // Click continue draft button
   await promotionPage.clickLanjutkanDraft();
   // Verify the data that the user has input is exist and correct
   await voucherBasicInfoPage.verifyFillHalfMandatoryFieldAndFillAllMandatoryField(product_voucher_data);
   // Add product in promotion
   await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
   // Verify basic info data on preview page
   await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
   // Filter scheduled promotion after create promotion
   await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Verify data on promotion list page
   await promotionPage.verifySinglePromotionData(product_voucher_data);
   // See details promotion
   await promotionPage.clickLihatDetail();
   // View details promotion basic info
   await detailPromoLaporan.viewDetailVoucherDiscountPercentage(product_voucher_data);
   // View details promotion product list
   await detailPromoProduct.verifyProductInVoucherList(first_product_data, second_product_data)
   // access to promotion online store menu
   await homePage.goToPromotionOnlineStoreMenu();
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Delete voucher on promotion list page
   await promotionPage.deleteSinglePromotion(product_voucher_data);
});

test('Bug SAAS-2287 - Voucher - Create draft with empty period time then save as draft and continue create product voucher ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher )', async ({page})=>
{
   // Test data
   product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'-', promotion_end_time:'-', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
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
   await voucherBasicInfoPage.createDraftWithEmptyPeriodTimeThenSaveAsDraft(product_voucher_data);
   // Filter draft promotion
   await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Click continue draft button
   await promotionPage.clickLanjutkanDraft();
   // Verify the data that the user has input is exist and correct
   await voucherBasicInfoPage.verifyCreateDraftWithEmptyPeriodTimeThenSaveAsDraft(product_voucher_data);
   // Filter draft promotion
   await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
   // Search based on promotion name
   await promotionPage.searchPromotion(product_voucher_data);
   // Delete voucher on promotion list page
   await promotionPage.deleteSinglePromotion(product_voucher_data);
});