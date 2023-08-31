const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')
let saaSDashboard, landingPage, homePage, loginPage, mailtrapPage, promotionPage, voucherBasicInfoPage,voucherAddProductPage,env

// Test data
const product_voucher_data = {promotion_name:randomizer.RandomShopVoucherName(), voucher_code:randomizer.RandomVoucherCode(), promotion_start_time:'', promotion_end_time:'', discount_amount:'15', maximum_discount_price:'Tanpa Batas', minimum_basket_price:'50000', usage_quantity:'5', marketplace_name:'Shopee', promotion_type:'Voucher Produk', displayVoucherSetting:'Umum', voucher_type:'Diskon', reward_type:'Persentase', promotion_list_start_time:'', promotion_list_end_time:'', promotion_status:'Draft'}
const first_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}
const second_product_data = {product_name:'', product_sku:'', product_price:'', product_stock:'', total_variant:''}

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
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Voucher - Create new product voucher and save to draft status from add product page then verify the data ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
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
    await voucherAddProductPage.addProductInPromotionAndclickSaveAsDraftButton(first_product_data, second_product_data);
    // Filter draft promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify draft basic info voucher data on promotion list page
    await promotionPage.verifySinglePromotionData(product_voucher_data)
    // Delete voucher on promotion list page
    await promotionPage.deleteSinglePromotion(product_voucher_data)
});

test('Voucher - Create new product voucher without add product ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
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
    await voucherAddProductPage.verifyCreateProductVoucherWithoutAddProduct();
    // Add product in promotion
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data, second_product_data);
});

test('Voucher - Validate choose product button disable when user still not choose product yet ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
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
    await voucherAddProductPage.verifyCreateProductVoucherWithoutAddProduct();
    // Add product in promotion
    await voucherAddProductPage.verifyChooseProductButtonOnThePopupDisable();
});

test('Voucher - Create new product voucher with empty stock product selected ( tags: @melaka-voucher @melaka-create-voucher-non-trx )', async ({page})=>
{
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
    await voucherAddProductPage.verifyAddProductWithEmptyProductSelected();
});

test('Voucher - Verify add multiple product ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial )', async ({page})=>
{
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
    await voucherAddProductPage.addProductInPromotionAndVerifyProductlist(first_product_data, second_product_data);
});

test('Voucher - Verify delete product from list ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial )', async ({page})=>
{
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
    // Delete one product
    await voucherAddProductPage.deleteProductAndVerifyProductDeleted(first_product_data, second_product_data);
});

test('Product Voucher - Click Isi Informasi Promosi text link from tambahkan produk page ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher)', async ({page})=>
{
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
    await voucherAddProductPage.addProductInPromotionAndclickContinueButton(first_product_data,second_product_data);
    // Click stepper 1
    await voucherAddProductPage.click_stepper_one();
    // Verify previous data still exist
    await voucherBasicInfoPage.verifyPrefilledDataCreateProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
});

test('Voucher - Search product list based on product name ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial )', async ({page})=>
{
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
    // Add product in promotion and search product by name
    await voucherAddProductPage.addProductInPromotionAndVerifyProductlist(first_product_data,second_product_data);
});

test('Voucher - Verify empty state no product found ( tags: @melaka-voucher @melaka-create-voucher-non-trx @melaka-regression-voucher-serial )', async ({page})=>
{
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
    // Add product in promotion and search product by name
    await voucherAddProductPage.addProductInPromotionAndVerifyProductlist(first_product_data,second_product_data);
    // Verify empty state no product found
    await voucherAddProductPage.verifyEmptyStateNoProductFound();
});

// Skeleton for multiple connection - voucher
test('Voucher - Validate product from primary shopee account will shown on voucher product list ( tags: @melaka-multiple_connection_voucher @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher )', async ({page})=>
{
    const email = process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'];
    const password = process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD'];
    const shopee_primary_account_product = 'Hype 11 - poster balap plastik'

    // Login using verified email
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click continue button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Validate product from primary account shown on voucher product list
    await voucherAddProductPage.validateProductVoucherFromPrimaryAccountShown(shopee_primary_account_product);
});

test('Voucher - Validate product from not primary shopee account will shown on voucher product list ( tags: @melaka-multiple_connection_voucher @melaka-regression-voucher-serial @melaka-smoke-test-serial-voucher )', async ({page})=>
{
    const email = process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'];
    const password = process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD'];
    const shopee_secondary_account_product = 'Hype 19 - Bubblewrap'

    // Login using verified email
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Click new promotion
    await promotionPage.createNewProductVoucher();
    // Input basic info and click continue button on basic info page
    await voucherBasicInfoPage.createProductVoucherWithDiscountbyPercentageAndNoLimitForMaximumDiscountPrice(product_voucher_data);
    // Validate product from not primary account not shown on voucher product list
    await voucherAddProductPage.validateProductVoucherFromNotPrimaryAccountWillNotShown(shopee_secondary_account_product);
});
