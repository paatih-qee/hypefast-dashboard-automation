const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')
let saaSDashboard, landingPage, homePage, loginPage, mailtrapPage, promotionPage, voucherBasicInfoPage,
voucherAddProductPage,voucherPreviewPage,discountBasicInfoPage,discountAddProductPage,discountPreviewPage,
detailPromoLaporan,detailPromoProduct

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    promotionPage = saaSDashboard.getPromotionPage();
    voucherBasicInfoPage = saaSDashboard.getVoucherBasicInfoPage();
    voucherAddProductPage = saaSDashboard.getVoucherAddProductPage();
    voucherPreviewPage = saaSDashboard.getVoucherPreviewPage();
    discountBasicInfoPage = saaSDashboard.getDiscountBasicInfoPage();
    discountAddProductPage = saaSDashboard.getDiscountAddProductPage();
    discountPreviewPage = saaSDashboard.getDiscountPreviewPage();
    detailPromoLaporan = saaSDashboard.getDetailPromotionLaporan();
    detailPromoProduct = saaSDashboard.getDetailPromotionProduct();
});

/*test('[Out of scope] Voucher - Search voucher based on promotion name, product name & SKU ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Karena search nya dihapus
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Search voucher based on promotion name, product name & SKU
    // Verify search result
});*/

test('Voucher - Search voucher and discount based on online shop & promotion type & promotion status( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    const shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    const discount_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Tokped auto 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Tokped auto 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // Create voucher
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
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data); // 170-171
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Create discount
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(discount_data);
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountNominal(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(discount_data,product1,product2);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(discount_data)
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // Filter based on shop voucher promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Delete discount promotion
    await promotionPage.deleteSinglePromotion(discount_data);
    // Reset filter
    await promotionPage.clickResetButton();
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // Filter based on discount promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Voucher Toko');
    // Delete voucher toko promotion
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test('Voucher - Verify promotion list default filter ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // verify default date range is empty
    await promotionPage.verifyDefaultFilter();
});

/*test.skip('[Out of scope] Voucher - Max date range can be selected is 3 months ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Menunggu datepicker
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Verify max date range can be selected is 3 months
});*/

/*test.skip('[Out of scope] Voucher - Select start date is greater than end date ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Menunggu datepicker
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select start date is greater than end date
});*/

test('Voucher - Click atur ulang filter ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Change online shop
    await promotionPage.filterBasedOnOnlineShop('Shopee')
    // Change online shop value from default to shopee
    await promotionPage.verifyFilterBasedOnOnlineShop('Shopee');
    // Change promotion type
    await promotionPage.filterBasedOnPromotionType('Voucher Toko')
    // Change promotion type value from default to voucher toko
    await promotionPage.verifyFilterBasedOnPromotionType('1 Terpilih');
    // Click atur ulang filter button and verify default field
    await promotionPage.clickResetButton();
    // Click atur ulang filter button and verify default field
    await promotionPage.clickApplyButton();
    // Verify default filter
    await promotionPage.verifyDefaultFilter();
});

test('Voucher - Only promotion with draft can be deleted ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Test data
    var shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Draft'}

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
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Verify duplicate button not visible
    await promotionPage.verifyButtonNotVisible('Duplicate');
    // Verify end button not visible
    await promotionPage.verifyButtonNotVisible('End');
    // Verify delete button is visible
    await promotionPage.verifyButtonVisible('Delete');
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data)
});

test('Voucher - Only promotion with secheduled status can be deleted ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Test data
    var shop_voucher_data = {promotion_name:await randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}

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
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailVoucherDiscountPercentage(shop_voucher_data);
    // View details promotion product list
    await detailPromoProduct.verifyDetailProdukDalamPromosiVoucherToko();
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Verify duplicate button not visible
    await promotionPage.verifyButtonVisible('Duplicate');
    // Verify end button not visible
    await promotionPage.verifyButtonNotVisible('End');
    // Verify delete button is visible
    await promotionPage.verifyButtonVisible('Delete');
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

/*test.skip('[Out of scope] Voucher - Only promotion with dijadwalkan status can be edited ( tags: @melaka-voucher @melaka-create-voucher-trx )', async ({page})=>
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
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.editSinglePromotion();
});*/

// Skeleton for multiple connection
test('Voucher - Validate text label sync promotion button ( tags: @melaka-voucher @melaka-regression-voucher-serial )', async ({page})=>
{   
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionVoucherAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Assert text label sync promotion button on promotion page
    await promotionPage.validateTextlabelSyncPromotionButton(); 
});