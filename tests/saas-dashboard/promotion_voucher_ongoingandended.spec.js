const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

// Test data
const shop_voucher_duplicate_fix_amount = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Dijadwalkan'}
const new_shop_voucher_duplicate_fix_amount = {promotion_name:'NEW VT discount fix amount duplicate', voucher_code:'VTFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'400', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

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


test('Voucher Toko - Create shop voucher dicount fix amount for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    await voucherBasicInfoPage.createShopVoucherForEndedStatus(shop_voucher_duplicate_fix_amount);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(shop_voucher_duplicate_fix_amount);
    // Filter dijadwalkan promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_duplicate_fix_amount)
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(shop_voucher_duplicate_fix_amount);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_shop_voucher_duplicate_fix_amount);
});

test.skip('Voucher Toko - Duplicate promotion shop voucher dicount fix amount with status dijadwalkan ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount fix amount ongoing ended', voucher_code:'VTFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    new_promotion_data = {promotion_name:'NEW VT discount fix amount duplicate', voucher_code:'VTFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'400', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on created status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Dijadwalkan');
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Duplicate promotion shop voucher dicount fix amount with status sedang berlangsung( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount fix amount ongoing ended', voucher_code:'VTFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    new_promotion_data = {promotion_name:'NEW VT discount fix amount duplicate', voucher_code:'VTFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'400', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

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
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Promotion shop voucher dicount fix amount with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'VT discount fix amount ongoing ended', voucher_code:'VTFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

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

test.skip('Voucher Toko - Duplicate promotion shop voucher dicount fix amount with status selesai ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount fix amount ongoing ended', voucher_code:'VTFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    new_promotion_data = {promotion_name:'NEW VT discount fix amount duplicate', voucher_code:'VTFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'400', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();

});

test.skip('Voucher Toko - Create new shop voucher with discount by percentage for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'VT discount percentage ongoing ended', voucher_code:'VTDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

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
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
});

test.skip('Voucher Toko - Duplicate promotion shop voucher with discount by percentage with status dijadwalkan ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount percentage ongoing ended', voucher_code:'VTDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVT discount percentage duplicate', voucher_code:'VTDPX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on created status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Dijadwalkan');
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Duplicate promotion shop voucher with discount by percentage with status sedang berlangsung( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount percentage ongoing ended', voucher_code:'VTDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVT discount percentage duplicate', voucher_code:'VTDPX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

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
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Promotion shop voucher with discount by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'VT discount percentage ongoing ended', voucher_code:'VTDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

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

test.skip('Voucher Toko - Duplicate promotion shop voucher with discount by percentage with status selesai ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount percentage ongoing ended', voucher_code:'VTDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVT discount percentage duplicate', voucher_code:'VTDPX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'5000', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Create new shop voucher with coins cashback by percentage for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'VT discount cashback ongoing ended', voucher_code:'VTCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}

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
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(shop_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
});

test.skip('Voucher Toko - Duplicate Ppromotion shop voucher with coins cashback by percentage with status dijadwalkan ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount cashback ongoing ended', voucher_code:'VTCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVT discount cashback duplicate', voucher_code:'VTCCX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on created status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Dijadwalkan');
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Duplicate promotion shop voucher with coins cashback by percentage with status sedang berlangsung ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount cashback ongoing ended', voucher_code:'VTCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVT discount cashback duplicate', voucher_code:'VTCCX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}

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
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Toko - Promotion shop voucher with coins cashback by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    shop_voucher_data = {promotion_name:'VT discount cashback ongoing ended', voucher_code:'VTCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}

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

test.skip('Voucher Toko - Duplicate promotion shop voucher with coins cashback by percentage with status selesai ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VT discount cashback ongoing ended', voucher_code:'VTCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVT discount cashback duplicate', voucher_code:'VTCCX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateShopVoucherForEndedStatus(new_promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Create new product voucher with discount by percentage for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'VP discount percentage ongoing ended', voucher_code:'VPDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data, first_product_data, second_product_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
});

test.skip('Voucher Produk - Duplicate promotion product voucher with discount by percentage with status dijadwalkan ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount percentage ongoing ended', voucher_code:'VPDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVP discount percent duplicate', voucher_code:'VPDPX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Dijadwalkan');
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate scheduled discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Duplicate promotion product voucher with discount by percentage with status sedang berlangsung( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount percentage ongoing ended', voucher_code:'VPDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVP discount percent duplicate', voucher_code:'VPDPX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Promotion product voucher with discount by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'VP discount percentage ongoing ended', voucher_code:'VPDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(product_voucher_data);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test.skip('Voucher Produk - Duplicate promotion product voucher with discount by percentage with status selesai ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount percentage ongoing ended', voucher_code:'VPDP', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEWVP discount percent duplicate', voucher_code:'VPDPX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndSetAmountForMaximumDiscountPrice(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Create new product voucher with discount fix amount for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'VP discount fix amount ongoing ended', voucher_code:'VPFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyFixAmount(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
});

test.skip('Voucher Produk - Duplicate promotion product voucher with discount fix amount with status dijadwalkan ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount fix amount ongoing ended', voucher_code:'VPFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    new_promotion_data = {promotion_name:'NEWVP discount fix amount duplicate', voucher_code:'VPFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Dijadwalkan');
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate scheduled discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.VerifyCreateProductVoucherWithDiscountbyFixAmount(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Duplicate promotion product voucher with discount fix amount with status sedang berlangsung( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount fix amount ongoing ended', voucher_code:'VPFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    new_promotion_data = {promotion_name:'NEWVP discount fix amount duplicate', voucher_code:'VPFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.VerifyCreateProductVoucherWithDiscountbyFixAmount(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Promotion product voucher with discount fix amount with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'VP discount fix amount ongoing ended', voucher_code:'VPFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(product_voucher_data);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test.skip('Voucher Produk - Duplicate Promotion product voucher with discount fix amount by percentage with status selesai ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount fix amount ongoing ended', voucher_code:'VPFA', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    new_promotion_data = {promotion_name:'NEWVP discount fix amount duplicate', voucher_code:'VPFAX', promotion_start_time:'', promotion_end_time:'', discount_amount:'-', maximum_discount_price:'-',nominal_reward:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Jumlah Pasti'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.VerifyCreateProductVoucherWithDiscountbyFixAmount(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Create new product voucher with coins cashback by percentage for on going and ended status purpose ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'VP discount cashback ongoing ended', voucher_code:'VPCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(product_voucher_data);
    // Verify data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data);
});

test.skip('Voucher Produk - Duplicate promotion product voucher with coins cashback by percentage with status dijadwalkan ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount cashback ongoing ended', voucher_code:'VPCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEW VP discount cashback duplicate', voucher_code:'VPCCX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(promotion_data, 'Dijadwalkan');
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate scheduled discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Duplicate promotion product voucher with coins cashback by percentage with status sedang berlangsung( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount cashback ongoing ended', voucher_code:'VPCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEW VP discount cashback duplicate', voucher_code:'VPCCX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Voucher Produk - Promotion product voucher with coins cashback by percentage with sedang berlangsung & selesai status cant be deleted ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    product_voucher_data = {promotion_name:'VP discount cashback ongoing ended', voucher_code:'VPCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Sedang Berlangsung');
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion status already changed to ended status
    await promotionPage.verifyPromotionStatusAlreadyChangedAndGoneFromList(product_voucher_data);
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(product_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test.skip('Voucher Produk - Duplicate Promotion product voucher with coins cashback by percentage with status selesai ( tags: @melaka-create-voucher-trx @ongoing-promotion-purpose )', async ({page})=>
{
    // Test data
    promotion_data = {promotion_name:'VP discount cashback ongoing ended', voucher_code:'VPCC', promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'10000', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    new_promotion_data = {promotion_name:'NEW VP discount cashback duplicate', voucher_code:'VPCCX', promotion_start_time:'', promotion_end_time:'', discount_amount:'10', maximum_discount_price:'100', minimum_basket_price:'500', usage_quantity:'3', marketplace_name:'Shopee', promotion_type:'Voucher Toko', displayVoucherSetting:'Umum', voucher_type:'Cashback Koin', reward_type:'Persentase'}
    first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product1 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
    product2 = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Assert first card data and status after filter
    await promotionPage.verifySinglePromotionDataWithStatus(shop_voucher_data, 'Selesai');
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await voucherBasicInfoPage.verifyDuplicatedPrefilledVoucherBasicInfo(promotion_data);
    await voucherBasicInfoPage.changeDuplicatedPrefilledVoucherBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await voucherAddProductPage.verifyDuplicatedPrefilledVoucherProducts(first_product_data, second_product_data);
    await voucherAddProductPage.changeDuplicatedPrefilledVoucherProductsValue(products1,products2);
    // Preview duplicated discount promotion
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndSetAmountForMaximumDiscountPrice(new_promotion_data, first_product_data, second_product_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});
