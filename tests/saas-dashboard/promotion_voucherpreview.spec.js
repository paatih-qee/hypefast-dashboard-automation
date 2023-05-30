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

test('Product Voucher - Create new product voucher and save to draft status from review page then verify the data ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Draft'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data,second_product_data);
    // Click save as draft on review page
    await voucherPreviewPage.clickSaveAsDraftButton();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Shop Voucher - Create new shop voucher and save to draft status from review page then verify the data ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Draft'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Click save as draft on review page
    await voucherPreviewPage.clickSaveAsDraftButton();
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Shop Voucher - Click Isi Informasi Promosi text link from preview page ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-smoke-test-serial-voucher)', async ({page})=>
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
    // Click stepper 1
    await voucherAddProductPage.click_stepper_one();
    // Verify previous data still exist
    await voucherBasicInfoPage.verifyPrefilledDataCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
});

test('Product Voucher - Search product list based on product name on review page ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Draft'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data,second_product_data);
    // Search based on product in promotion
    await voucherPreviewPage.verifyProductListOnPreviewPage(first_product_data, second_product_data);
    // Verify no search result found state
    await voucherPreviewPage.verifyNoresultFoundState();
});
