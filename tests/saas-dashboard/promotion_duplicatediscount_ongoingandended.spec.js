const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard, landingPage, homePage, loginPage, mailtrapPage, promotionPage, discountBasicInfoPage,discountAddProductPage,discountPreviewPage

let env = process.env.ENV;
let email_shopee = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
let password_shopee = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
test.describe.configure({ mode: 'parallel' });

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
    discountBasicInfoPage = saaSDashboard.getDiscountBasicInfoPage();
    discountAddProductPage = saaSDashboard.getDiscountAddProductPage();
    discountPreviewPage = saaSDashboard.getDiscountPreviewPage();
    await loginPage.goToLoginPage();
});

test('Discount - Create tokopedia discount for ended cases ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createForEndedBasicInfoTokopedia(promotion_data);
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountNominal(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2);
    // verify promotion detail on promotion list page
    await promotionPage.verifySinglePromotionData(promotion_data)
});

test('Discount - Duplicate tokopedia scheduled promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'};
    const product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const product2 = {product_name:'Auto tokped ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_promotion_data = {promotion_name:'Duplicated Scheduled Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Auto tokped ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on scheduled status and assert promotion list only scheduled status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    //await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with scheduled status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonVisible();
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotionNotAvailable();
});

test.skip('Discount - Create shopee discount for ended cases ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createForEndedBasicInfoMulti(promotion_data);
    // Complete add shopee with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountPercentage(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount();
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
});

test('Discount - Duplicate scheduled shopee promotion using different period ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-discount)', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for duplicate cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Scheduled Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_promotion_data2 = {promotion_name:'Failed Duplicated Scheduled Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto shopee ended 03', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_product2 = {product_name:'Auto shopee 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithPromotionAccount();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountNominal(product1, product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // Filter based on status on schedule
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    await promotionPage.searchPromotion(promotion_data);
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate scheduled discount promotion - products
    await discountAddProductPage.validateAddProductSingleMarketplace(product1,product2);
    await discountAddProductPage.addProductClickLanjutkan();
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,product1,product2);
    // search 1st promotion to duplicate again the same promotion SAAS-2701
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    // duplicate 1st promotion with same date
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValueSamePeriod(new_promotion_data2);
    // validate product is not available in step 2
    await discountAddProductPage.validateDuplicateProductNotAvailable(product1,product2);
    await discountAddProductPage.addProductShopeeDiscountNominal(new_product1, new_product2);
    // validate product1 & 2 is not carried to preview page
    await discountPreviewPage.previewValidateRemovingNotAvailable(product1,product2);
    // access to my promotion menu
    await homePage.goToPromotionOnlineStoreMenu();
    // verify promotion detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(new_promotion_data);
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(new_promotion_data);
    // search 1st discount
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Duplicate scheduled shopee promotion using same period ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-shopee-serial-discount )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for duplicate cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Scheduled Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto shopee ended 03', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_product2 = {product_name:'Auto Shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    
    test.slow();
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountNominal(product1, product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // Filter based on status on schedule
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Duplicate scheduled discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValueSamePeriod(new_promotion_data);
    // validate product is not available in step 2
    await discountAddProductPage.validateDuplicateProductNotAvailable(product1,product2);
    await discountAddProductPage.addProductShopeeDiscountNominal(new_product1, new_product2);
    // validate product1 & 2 is not carried to preview page
    await discountPreviewPage.previewValidateRemovingNotAvailable(product1,product2);
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data, new_product1, new_product2);
    // verify promotion detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(new_promotion_data);
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(new_promotion_data);
    // search 1st discount
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Delete promotion duplicated from scheduled
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee for ended cases( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon Multi for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createForEndedBasicInfoMulti(promotion_data);
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductMultiDiscountNominal(product1_tokped,product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount();
    // verify promotion detail for multi
    await promotionPage.verifyMultiplePromotionData(promotion_data);
});

test('Discount - Duplicate tokopedia ongoing promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'};
    const product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const product2 = {product_name:'Auto tokped ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_promotion_data = {promotion_name:'Duplicated ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Auto tokped ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotionNotAvailable();
});

test('Discount - Tokopedia discount End promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'}
    promotion_data.promotion_start_time = await discountBasicInfoPage.setDateAndTime(0)
    promotion_data.promotion_end_time = await discountBasicInfoPage.setDateAndTime(1)

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data); //how to passed the date from  previous test case?
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test('Discount - Duplicate tokopedia ended promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon tokopedia for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Selesai'};
    const product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const product2 = {product_name:'Auto tokped ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_promotion_data = {promotion_name:'Duplicated ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto tokped ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Auto tokped ended 03', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

// beda job
test.skip('Discount - Duplicate ongoing shopee promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Auto shopee ended 03', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Shopee discount End promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Sedang Berlangsung'}
    promotion_data.promotion_start_time = await discountBasicInfoPage.setDateAndTime(0)
    promotion_data.promotion_end_time = await discountBasicInfoPage.setDateAndTime(1)

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Change ongoing status to be ended status
    await promotionPage.endSinglePromotion();
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Validate end promotion button should be disabled for ended voucher
    await promotionPage.verifyEndButtonNotVisible();
    // Verify end date will be updated with current datetime
    await promotionPage.verifyPromotionDateUpdatedToCurrentDate();
});

test.skip('Discount - Duplicate ended shopee promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:'Diskon Shopee for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee ended 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const new_promotion_data = {promotion_name:'Duplicated Ended Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};
    const new_product1 = {product_name:'Auto shopee ended 01', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};
    const new_product2 = {product_name:'Auto shopee ended 03', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]};


    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ended status and assert promotion list only ended status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Selesai');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ended status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ended discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    await discountBasicInfoPage.changeDuplicatedPrefilledDiscountBasicInfoValue(new_promotion_data);
    // Duplicate ended discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1,product2);
    await discountAddProductPage.changeDuplicatedPrefilledDiscountProductsValue(new_product1,new_product2);
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,new_product1,new_product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ended
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Multi discount End promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // End tokopedia from multi
    await promotionPage.endSinglePromotion();
    // Verify tokopedia end date will be updated with current datetime
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // end shopee from multi
    await promotionPage.endSinglePromotion();
    // Verify shopee end date will be updated with current datetime
});

test.skip('Discount - Duplicate with overlaped product from bundle tokopedia ongoing promotion ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:'Diskon Multi for ended cases', promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''};
    const product1_tokped = {product_name:'Auto tokped ended 01',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''};
    const product2_tokped = {product_name:'Auto tokped ended 02',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''};
    const new_promotion_data = {promotion_name:'Duplicated Ongoing Promotion', promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('tokopedia');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Assert promotion list with ongoing status cant be delete (delete button not show)
    await promotionPage.verifyDeleteButtonNotVisible();
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    // Set start time and end time as overlaped
    await discountBasicIndoPage.changeDuplicatedPrefilledDiscountDateToOverlaped(new_promotion_data);
    // Duplicate ongoing discount promotion - products should be empty
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProductsIsEmpty();
    await discountAddProductPage.addProductClickDraft();
    // verify promotion detail as a draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
    // Reset Filter - Duplicate Shopee
    await promotionPage.clickResetButton();
    // Filter promotion based on ongoing status and assert promotion list only ongoing status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Sedang Berlangsung');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('shopee');
    // verify first list data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Duplicate ongoing discount promotion - basic info
    await promotionPage.clickDuplicatePromotion();
    await discountBasicInfoPage.verifyDuplicatedPrefilledDiscountBasicInfo(promotion_data);
    // Set start time and end time as overlaped
    await discountBasicIndoPage.changeDuplicatedPrefilledDiscountDateToOverlaped(new_promotion_data);
    // Duplicate ongoing discount promotion - products
    await discountAddProductPage.verifyDuplicatedPrefilledDiscountProducts(product1_shopee,product2_shopee);
    await discountAddProductPage.addProductClickLanjutkan();
    // Preview duplicated discount promotion
    await discountPreviewPage.previewCompleteShopeeDiscount(new_promotion_data,product1_tokped,product2_tokped);
    // verify email for failed creation discount
    // verify promotion detail as a draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(new_promotion_data);
    // Delete promotion duplicated from ongoing
    await promotionPage.deleteSinglePromotion();
});
