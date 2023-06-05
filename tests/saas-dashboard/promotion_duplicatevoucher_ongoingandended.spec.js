const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

// Test data shop voucher discount fix amount
const shop_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const scheduled_shop_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'5000', minimum_basket_price:'50000', usage_quantity:'10', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ongoing_shop_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'3000', minimum_basket_price:'30000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ended_shop_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'2000', minimum_basket_price:'20000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
// Test data shop voucher discount percentage
const shop_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const scheduled_shop_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'10000', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ongoing_shop_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'5', maximum_discount_price:'10000', minimum_basket_price:'5000', usage_quantity:'1', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ended_shop_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'5', maximum_discount_price:'10000', minimum_basket_price:'5000', usage_quantity:'1', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
// Test data shop voucher coins cashback percentage
const shop_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const scheduled_shop_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ongoing_shop_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'4', maximum_discount_price:'1500', minimum_basket_price:'1100', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ended_shop_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'4', maximum_discount_price:'1500', minimum_basket_price:'1100', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
// Test data product voucher discount percentage
const product_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const scheduled_product_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'5', maximum_discount_price:'2000', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ongoing_product_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'6', maximum_discount_price:'2500', minimum_basket_price:'5100', usage_quantity:'10', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ended_product_voucher_data_duplicate_discount_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'7', maximum_discount_price:'2700', minimum_basket_price:'5200', usage_quantity:'7', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
// Test data product voucher discount fix amount
const product_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const scheduled_product_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'5000', minimum_basket_price:'50000', usage_quantity:'10', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ongoing_product_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'3000', minimum_basket_price:'30000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ended_product_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'', maximum_discount_price:'',nominal_reward:'2000', minimum_basket_price:'20000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
// Test data product voucher coins cashback percentage
const product_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const scheduled_product_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ongoing_product_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'4', maximum_discount_price:'1500', minimum_basket_price:'1100', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const ended_product_voucher_data_duplicate_coinscashback_percentage = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'4', maximum_discount_price:'1500', minimum_basket_price:'1100', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
const second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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


test('Voucher Toko - Create shop voucher dicount fix amount for dijadwalkan and ongoing and ended status purpose ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherForEndedStatus(shop_voucher_duplicate_fix_amount);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(shop_voucher_duplicate_fix_amount);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_duplicate_fix_amount);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_duplicate_fix_amount)
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_duplicate_fix_amount);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(scheduled_shop_voucher_duplicate_fix_amount);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(scheduled_shop_voucher_duplicate_fix_amount);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(scheduled_shop_voucher_duplicate_fix_amount);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(scheduled_shop_voucher_duplicate_fix_amount);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(scheduled_shop_voucher_duplicate_fix_amount);
});

test('Voucher Toko - Duplicate promotion shop voucher dicount fix amount with status sedang berlangsung( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_duplicate_fix_amount)
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(ongoing_shop_voucher_duplicate_fix_amount);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(ongoing_shop_voucher_duplicate_fix_amount);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(ongoing_shop_voucher_duplicate_fix_amount);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion(ongoing_shop_voucher_duplicate_fix_amount);
});

test('Voucher Toko - Promotion shop voucher dicount fix amount with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_duplicate_fix_amount)
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(shop_voucher_duplicate_fix_amount);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_duplicate_fix_amount)
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Voucher Toko - Duplicate promotion shop voucher dicount fix amount with status selesai ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on created status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_duplicate_fix_amount)
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_duplicate_fix_amount);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(ended_shop_voucher_duplicate_fix_amount);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(ended_shop_voucher_duplicate_fix_amount);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(ended_shop_voucher_duplicate_fix_amount);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion(ended_shop_voucher_duplicate_fix_amount);
});

test('Voucher Toko - Create new shop voucher with discount by percentage for dijadwalkan and ongoing and ended status purpose ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data_duplicate_discount_percentage);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data_duplicate_discount_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data_duplicate_discount_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_discount_percentage);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_data_duplicate_discount_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(scheduled_shop_voucher_data_duplicate_discount_percentage);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(scheduled_shop_voucher_data_duplicate_discount_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(scheduled_shop_voucher_data_duplicate_discount_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(scheduled_shop_voucher_data_duplicate_discount_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(scheduled_shop_voucher_data_duplicate_discount_percentage);
});

test('Voucher Toko - Duplicate promotion shop voucher with discount by percentage with status sedang berlangsung ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_data_duplicate_discount_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(ongoing_shop_voucher_data_duplicate_discount_percentage);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(ongoing_shop_voucher_data_duplicate_discount_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ongoing_shop_voucher_data_duplicate_discount_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ongoing_shop_voucher_data_duplicate_discount_percentage);
});

test('Voucher Toko - Promotion shop voucher with discount by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(shop_voucher_data_duplicate_discount_percentage);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Voucher Toko - Duplicate promotion shop voucher with discount by percentage with status selesai ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_data_duplicate_discount_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(ended_shop_voucher_data_duplicate_discount_percentage);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(ended_shop_voucher_data_duplicate_discount_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ended_shop_voucher_data_duplicate_discount_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ended_shop_voucher_data_duplicate_discount_percentage);
});

test('Voucher Toko - Create new shop voucher with coins cashback by percentage for dijadwalkan ongoing and ended status purpose ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data_duplicate_coinscashback_percentage);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data_duplicate_coinscashback_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(shop_voucher_data_duplicate_coinscashback_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_coinscashback_percentage);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_data_duplicate_coinscashback_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(scheduled_shop_voucher_data_duplicate_coinscashback_percentage);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(scheduled_shop_voucher_data_duplicate_coinscashback_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(scheduled_shop_voucher_data_duplicate_coinscashback_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(scheduled_shop_voucher_data_duplicate_coinscashback_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(scheduled_shop_voucher_data_duplicate_discount_percentage);
});

test('Voucher Toko - Duplicate promotion shop voucher with coins cashback by percentage with status sedang berlangsung ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_data_duplicate_coinscashback_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(ongoing_shop_voucher_data_duplicate_coinscashback_percentage);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(scheduled_shop_voucher_data_duplicate_coinscashback_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(ongoing_shop_voucher_data_duplicate_coinscashback_percentage);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion(ongoing_shop_voucher_data_duplicate_coinscashback_percentage);
});

test('Voucher Toko - Promotion shop voucher with coins cashback by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(shop_voucher_data_duplicate_coinscashback_percentage);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Voucher Toko - Duplicate promotion shop voucher with coins cashback by percentage with status selesai ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(shop_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_data_duplicate_coinscashback_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(ended_shop_voucher_data_duplicate_coinscashback_percentage);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(ended_shop_voucher_data_duplicate_coinscashback_percentage);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(ended_shop_voucher_data_duplicate_coinscashback_percentage);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion(ended_shop_voucher_data_duplicate_coinscashback_percentage);
});

test('Voucher Produk - Create new product voucher with discount by percentage for dijadwalkan ongoing and ended status purpose ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data_duplicate_discount_percentage);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data_duplicate_discount_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data_duplicate_discount_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_discount_percentage);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_data_duplicate_discount_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(scheduled_product_voucher_data_duplicate_discount_percentage);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(scheduled_product_voucher_data_duplicate_discount_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(scheduled_product_voucher_data_duplicate_discount_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(scheduled_product_voucher_data_duplicate_discount_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(scheduled_product_voucher_data_duplicate_discount_percentage);
});

test('Voucher Produk - Duplicate promotion product voucher with discount by percentage with status sedang berlangsung ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_data_duplicate_discount_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(ongoing_product_voucher_data_duplicate_discount_percentage);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(ongoing_product_voucher_data_duplicate_discount_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ongoing_product_voucher_data_duplicate_discount_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ongoing_product_voucher_data_duplicate_discount_percentage);
});

test('Voucher Produk - Promotion product voucher with discount by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(product_voucher_data_duplicate_discount_percentage);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_discount_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Voucher Produk - Duplicate promotion product voucher with discount by percentage with status selesai ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_data_duplicate_discount_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueDiscountPercentage(ended_product_voucher_data_duplicate_discount_percentage);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(ended_product_voucher_data_duplicate_discount_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ended_product_voucher_data_duplicate_discount_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ended_product_voucher_data_duplicate_discount_percentage);
});

test('Voucher Produk - Create new product voucher with discount fix amount for dijadwalkan ongoing and ended status purpose ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyFixAmount(product_voucher_duplicate_fix_amount);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(product_voucher_duplicate_fix_amount, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_duplicate_fix_amount);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_duplicate_fix_amount);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_duplicate_fix_amount);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(scheduled_product_voucher_duplicate_fix_amount);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(scheduled_product_voucher_duplicate_fix_amount, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(scheduled_product_voucher_duplicate_fix_amount);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(scheduled_product_voucher_duplicate_fix_amount);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(scheduled_product_voucher_duplicate_fix_amount);
});

test('Voucher Produk - Duplicate promotion product voucher with discount fix amount with status sedang berlangsung ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_duplicate_fix_amount);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_duplicate_fix_amount);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(ongoing_product_voucher_duplicate_fix_amount);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(ongoing_product_voucher_duplicate_fix_amount, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ongoing_product_voucher_duplicate_fix_amount);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ongoing_product_voucher_duplicate_fix_amount);
});

test('Voucher Produk - Promotion product voucher with discount fix amount with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_duplicate_fix_amount);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(product_voucher_duplicate_fix_amount);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(product_voucher_duplicate_fix_amount);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Voucher Produk - Duplicate Promotion product voucher with discount fix amount by percentage with status selesai ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_duplicate_fix_amount);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_duplicate_fix_amount);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(ended_product_voucher_duplicate_fix_amount);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(ended_product_voucher_duplicate_fix_amount, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ended_product_voucher_duplicate_fix_amount);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ended_product_voucher_duplicate_fix_amount);
});

test('Voucher Produk - Create new product voucher with coins cashback by percentage for dijadwalkan ongoing and ended status purpose ( tags: @melaka-voucher @melaka-create-voucher-trx @melaka-regression-voucher-serial )', async ({page})=>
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
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data_duplicate_coinscashback_percentage);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data_duplicate_coinscashback_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(product_voucher_data_duplicate_coinscashback_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_coinscashback_percentage);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_data_duplicate_coinscashback_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(scheduled_product_voucher_data_duplicate_coinscashback_percentage);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(scheduled_product_voucher_data_duplicate_coinscashback_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Search based on promotion name
    await promotionPage.searchPromotion(scheduled_product_voucher_data_duplicate_coinscashback_percentage);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(scheduled_product_voucher_data_duplicate_coinscashback_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(scheduled_product_voucher_data_duplicate_coinscashback_percentage);
});

test('Voucher Produk - Duplicate promotion product voucher with coins cashback by percentage with status sedang berlangsung ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_data_duplicate_coinscashback_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(ongoing_product_voucher_data_duplicate_coinscashback_percentage);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(ongoing_product_voucher_data_duplicate_coinscashback_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ongoing_product_voucher_data_duplicate_coinscashback_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ongoing_product_voucher_data_duplicate_coinscashback_percentage);
});

test('Voucher Produk - Promotion product voucher with coins cashback by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(product_voucher_data_duplicate_coinscashback_percentage);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Voucher Produk - Duplicate Promotion product voucher with coins cashback by percentage with status selesai ( tags: @melaka-voucher @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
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
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data_duplicate_coinscashback_percentage);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    // Verify pre-filled data
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(product_voucher_data_duplicate_coinscashback_percentage);
    // Change from pre-filled to new data
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValueCoinCashbackPercentage(ended_product_voucher_data_duplicate_coinscashback_percentage);
    // Add product in promotion
    await voucherAddProductPage.verifyAddProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(ended_product_voucher_data_duplicate_coinscashback_percentage, first_product_data, second_product_data);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(ended_product_voucher_data_duplicate_coinscashback_percentage);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(ended_product_voucher_data_duplicate_coinscashback_percentage);
});
