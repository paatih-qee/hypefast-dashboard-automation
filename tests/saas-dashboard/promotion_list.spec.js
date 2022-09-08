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

test.skip('[Out of scope] Voucher - Search voucher based on promotion name, product name & SKU ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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
});

test.skip('Voucher - Search voucher and discount based on promotion period, online shop, promotion type & promotion status( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    const shop_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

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
    await discountBasicInfoPage.createBasicInfoTokopediaForFilterValidate(promotion_data); 
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountNominal(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount();
    // Filter based on period date
    await promotionPage.filterBasedOnPeriodTimeAndverifyListPromotion()
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await homePage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnOnlineShopAndverifyListPromotion('Shopee');
    // Filter based on shop voucher promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Voucher Toko');
    // Delete discount promotion
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnOnlineShopAndverifyListPromotion('Tokopedia');
    // Filter based on discount promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Delete voucher toko promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Voucher - Default selected for Date Range is Last 30 Days ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Mau liat datepickernya dulu
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // verify default selected for Date Range is Last 30 Days
    await promotionPage.verifyDefaultDateRange();
});

test.skip('[Out of scope] Voucher - Max date range can be selected is 3 months ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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
});

test.skip('[Out of scope] Voucher - Select start date is greater than end date ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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
});

test.skip('[Out of scope] Voucher - Select start date is less than current time ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Menunggu datepicker
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Select start date is less than current time
});

test.skip('Voucher - Click atur ulang filter ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Update all default field value
    // Change online shop value from default to shopee
    await promotionPage.filterBasedOnOnOnlineShop('Shopee');
    // Change promotion type value from default to voucher toko
    await promotionPage.filterBasedOnPromotionType('Voucher Toko');
    // Click atur ulang filter button and verify default field
    await promotionPage.clickResetButton();
});

test.skip('Voucher - Only promotion with draft and secheduled status can be deleted ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Already covered in create voucher case delete voucher and delete draft
    // Voucher - Create voucher toko and save to draft status from basic info page then verify the data
    // Voucher - Create new shop voucher with discount by percentage and set amount for maximum discount price
});

test.skip('Voucher - Only promotion with dijadwalkan status can be edited ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
});

test.skip('Voucher - Create voucher for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'Automation voucher for validate ongoing status', voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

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
    await voucherBasicInfoPage.createShopVoucherForEndedStatus(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data)
    // Validate end promotion button should be disabled for scheduled voucher
});

test.skip('Voucher - Promotion with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'Automation voucher for validate ongoing status', voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:await voucherBasicInfoPage.setDateAndTime(0), promotion_end_time:await voucherBasicInfoPage.setDateAndTime(1), discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(shop_voucher_data);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});
