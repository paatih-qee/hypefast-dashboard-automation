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

test.skip('Voucher - Create new shop voucher with discount by percentage and set amount for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with discount by percentage and no limit for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with discount & by fix amount ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with coins cashback by percentage and set amount for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with coins cashback by percentage and no limit for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    await voucherBasicInfoPage.createShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(shop_voucher_data);
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with display voucher early ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    await voucherBasicInfoPage.createShopVoucherWithDisplayVoucherEarly(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithDisplayVoucherEarly(shop_voucher_data);
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with general display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    await voucherBasicInfoPage.createShopWithGeneralDisplayVoucherPage(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopWithGeneralDisplayVoucherPage(shop_voucher_data);
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with private display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    await voucherBasicInfoPage.createShopVoucherWithPrivateDisplayVoucherPage(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithPrivateDisplayVoucherPage(shop_voucher_data);
    // Verify data and status on promotion list page & delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(shop_voucher_data);
});

test.skip('Voucher - Create new shop voucher with spesific channel display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}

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
    await voucherBasicInfoPage.createShopVoucherWithSpesificChannelDislpayVoucherPage(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateShopVoucherWithSpesificChannelDislpayVoucherPage(shop_voucher_data);
    // Verify data and status on promotion list page & 
    await promotionPage.verifySinglePromotionData(shop_voucher_data);
    // delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(await shop_voucher_data.shop_voucher_name, 'Shopee');
});

test.skip('Voucher - Create new shop voucher with same voucher code ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    shop_voucher_data = {shop_voucher_name:randomizer.RandomShopVoucherName(), voucher_code:'E5DS', start_time:'', end_time:''}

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
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createShopVoucherWithDiscountbyFixAmount(shop_voucher_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyErrorDuplicateVoucherCode(shop_voucher_data);
});

test.skip('Voucher - Create new product voucher with discount by percentage and set amount for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with discount by percentage and no limit for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with discount & by fix amount ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with coins cashback by percentage and set amount for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with coins cashback by percentage and no limit for maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    await voucherBasicInfoPage.createProductVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithCoinsCashbackbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with display voucher early ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    await voucherBasicInfoPage.createProductVoucherWithDisplayVoucherEarly(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithDisplayVoucherEarly(product_voucher_data);
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with general display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    await voucherBasicInfoPage.createProductVoucherWithGeneralDisplayVoucherPage(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithGeneralDisplayVoucherPage(product_voucher_data);
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with private display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    await voucherBasicInfoPage.createProductVoucherWithPrivateDisplayVoucherPage(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithPrivateDisplayVoucherPage(product_voucher_data);
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new product voucher with spesific channel display voucher page ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Test data
    product_voucher_data = {product_voucher_name:randomizer.RandomProductVoucherName(), voucher_code:randomizer.RandomVoucherCode(), start_time:'', end_time:''}
    first_product_data = {get_popup_first_list_product_name:'', get_popup_first_list_sku_number:'', get_popup_first_list_product_price:'', get_popup_first_list_total_stock:'', get_popup_first_list_variant:''}
    second_product_data = {get_popup_second_list_product_name:'', get_popup_second_list_sku_number:'', get_popup_second_list_product_price:'', get_popup_second_list_total_stock:'', get_popup_second_list_variant:''}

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
    await voucherBasicInfoPage.createProductVoucherWithSpesificChannelDislpayVoucherPage(product_voucher_data);
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
    // Verify basic info data on preview page
    await voucherPreviewPage.verifyCreateProductVoucherWithSpesificChannelDislpayVoucherPage(product_voucher_data);
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});
