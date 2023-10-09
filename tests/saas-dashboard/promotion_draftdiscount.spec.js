const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let saaSDashboard, landingPage, homePage, loginPage, mailtrapPage, promotionPage, discountBasicInfoPage,
discountAddProductPage,discountPreviewPage, detailPromoLaporan, detailPromoProduct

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
    detailPromoProduct = saaSDashboard.getDetailPromotionProduct();
    detailPromoLaporan = saaSDashboard.getDetailPromotionLaporan();
    await loginPage.goToLoginPage();
});

test('Discount - Create discount Tokopedia - Continue draft step 1 - Continue draft step 2 ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression @melaka-regression-discount-serial @melaka-smoke-test-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    test.slow();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik save as draft
    await discountBasicInfoPage.createTokpedThenDraft(promotion_data);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan Draft from list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page tokopedia discount
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page tokopedia discount
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product tokopedia discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // verify the data in preview page
    await discountPreviewPage.previewValidateTokped(promotion_data, product1, product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page tokopedia discount
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product tokopedia discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1,product2);
    // verify data in promotion list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete promotioon from the list
    await promotionPage.deleteSinglePromotion(promotion_data);
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifiedDraftDeleted(promotion_data);
});

test('Discount - Create Shopee discount - Continue draft step 1 - Continue draft step 2 ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression @melaka-regression-discount-serial @melaka-smoke-test-discount )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    test.slow();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik save as draft
    await discountBasicInfoPage.createShopeeThenDraft(promotion_data);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan Draft from list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product shopee discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // verify the data in preview page
    await discountPreviewPage.previewValidateShopee(promotion_data, product1, product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // validate add product page for shopee
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data,product1,product2);
    // verify data in promotion list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionData(promotion_data); //Error Saas-1389
    //delete promotioon from the list
    await promotionPage.deleteSinglePromotion(promotion_data);
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifiedDraftDeleted(promotion_data);
});

test('Discount - Create Multi discount - Continue draft step 1 - Continue draft step 2 ( tags:test-run @melaka-discount @melaka-create-discount-trx @melaka-regression @melaka-regression-discount-serial @melaka-smoke-test-discount )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'botol 07092303 nosku',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'botol 07092303 nosku',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'botol tkpd sku 310304',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'botol tkpd sku 310304',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    test.slow();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik save as draft
    await discountBasicInfoPage.createMultiThenDraft(promotion_data);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan Draft from list
    await promotionPage.clickLanjutkanDraft();
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductMultiThenDraft(product1_tokped,product1_shopee,product2_tokped,product2_shopee); //Error Saas-1390
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info multi marketplace
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // validate from add product page
    await discountAddProductPage.validateAddProductMultiMarketplace(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // verify the data in preview page
    await discountPreviewPage.previewValidateMultiNotFound(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionDataDraft(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info multi marketplace
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // validate from add product page
    await discountAddProductPage.validateAddProductMultiMarketplace(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify promotion detail for multi
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
    // verified no draft with same name left
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifiedDraftDeleted(promotion_data);
});

test('Discount - Create discount Tokopedia - Continue Draft when product already used in another discount promotion( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const promotion_data2 = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_updated = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_updated = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    test.slow();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data2);
    // complete add product and setup and click lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1_updated,product2_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data2, product1_updated,product2_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // validate discount tokped 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page tokopedia discount
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product tokopedia discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewUnavailableProduct(product1, product2);  //error saaS-1393 & 1394 , change expectation
    // Verify data in draft list and validate data is moved to draft
    await homePage.goToMyPromotionMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    //await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // verify data promotion2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Delete promotion2
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create discount Shopee - Continue Draft when product already used in another discount promotion with same period date ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const promotion_data2 = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_updated = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_updated = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    test.slow();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik save as draft
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik Lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data2);
    // complete add product and setup and click Lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1_updated,product2_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data2, product1_updated,product2_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Shopee 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product shopee discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewUnavailableProduct(promotion_data, product1, product2); //change flow due to saaS-1392 & story saaS-1373
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // filter data by status
    await homePage.goToMyPromotionMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on shopee online shop
    //await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // verify data promotion2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Delete promotion2
    await promotionPage.deleteSinglePromotion(promotion_data2);
});

test.skip('Discount - Create Multi discount - Continue Draft when product already used in another discount promotion with same period date ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    //test data
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_tokped_updated = {product_name:'Multi update 001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_shopee_updated = {product_name:'Multi update 001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_tokped_updated = {product_name:'Multi update 002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_shopee_updated = {product_name:'Multi update 002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik Lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductMultiThenDraft(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data2);
    // complete add product and setup and click lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1_tokped_updated,product1_shopee_updated, product2_tokped_updated, product2_shopee_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data2, product1_tokped_updated,product1_shopee_updated, product2_tokped_updated, product2_shopee_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Shopee 2 in promotion list
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product shopee discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // validate email for creation failed
    // Verify data in draft list and validate data is moved to draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data);
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
    // filter data by status and verify promotion 2
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data2);
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Create discount Tokopedia partial success - Continue Draft when some of product already used in another discount promotion( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const promotion_data2 = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_updated = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_updated = {product_name:'Auto update 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const total_failed_product = '1';
    const total_product = '2';
    const creation_status = 'Berhasil Sebagian';
    const subject_email = '';

    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data2);
    // complete add product and setup and click lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1_updated,product2_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteTokopediaDiscount(product1_updated,product2_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount tokped 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page tokopedia discount
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product tokopedia discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // complete the discount
    await discountPreviewPage.previewCompleteTokopediaDiscount(product1, product2);
    // validate email for creation partial success
    await mailtrapPage.verifyPromotionCreation(subject_email, promotion_data, creation_status);
    // Verify data in promotion list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify promotion has been created in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lihat detail
    await promotionPage.clickLihatDetail();
    //verify produk success dalam promosi
    await detailPromoProduct.verifyProductDicountInList(product2);
    // verify produk gagal dalam promosi
    await detailPromoProduct.verifyProductFailed(product1, total_failed_product, total_product);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    //delete tokopedia discount promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // verify data promotion2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Delete promotion2
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create discount Shopee partial success-failed - Continue Draft when product already used in another discount, shopee promotion will be declared as failed ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const promotion_data2 = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_updated = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_updated = {product_name:'Auto update shopee 02', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const subject_email = '';
    const creation_status = 'Gagal';

    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik save as draft
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik Lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data2);
    // complete add product and setup and click Lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1_updated,product2_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1_updated,product2_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Shopee 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product shopee discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // validate email for creation failed
    await mailtrapPage.verifyPromotionCreation(subject_email, promotion_data, creation_status);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Verify data in draft list and validate data is moved to draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete draft promotion 1 shopee
    await promotionPage.deleteSinglePromotion(promotion_data);
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // verify data promotion2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Delete promotion2
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create Multi discount partial success - Shopee discount should be failed, and tokopedia discount should be partially success ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const promotion_data2 = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const product1_tokped = {product_name:'Auto tokped 001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_shopee = {product_name:'Auto shopee 001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_tokped = {product_name:'Auto tokped 002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_shopee = {product_name:'Auto shopee 002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_tokped_updated = {product_name:'Auto tokped 001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_shopee_updated = {product_name:'Auto shopee 001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_tokped_updated = {product_name:'Auto update 002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_shopee_updated = {product_name:'Auto update shopee 02',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const total_failed_product = '1';
    const total_product = '2';
    const creation_status_tokopedia = 'Berhasil Sebagian';
    const subject_email_tokopedia = '';
    const creation_status_shopee = 'Gagal';
    const subject_email_shopee = '';


    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik Lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductMultiThenDraft(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data2);
    // complete add product and setup and click lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped_updated,product1_shopee_updated, product2_tokped_updated, product2_shopee_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data2, product1_tokped_updated,product1_shopee_updated, product2_tokped_updated, product2_shopee_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Multi 2 in promotion list
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifyMultiPromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Multi discount
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product Multi discount
    await discountAddProductPage.validateAddProductMultiMarketplace(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // complete the discount
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // validate email for tokopedia discount partial success
    await mailtrapPage.verifyPromotionCreation(subject_email_tokopedia, promotion_data, creation_status_tokopedia);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Filter based on status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify promotion has been created in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lihat detail
    await promotionPage.clickLihatDetail();
    //verify produk success dalam promosi
    await detailPromoProduct.verifyProductDicountInList(product2_tokped);
    // verify produk gagal dalam promosi
    await detailPromoProduct.verifyProductFailed(product1_tokped, total_failed_product, total_product);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // validate email for Shopee creation failed
    await mailtrapPage.verifyPromotionCreation(subject_email_shopee, promotion_data, creation_status_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Verify data in draft list and validate data is moved to draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // filter data by status and verify promotion 2
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data2);
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
});

test('Discount - Create discount Shopee - Continue Draft when product already used in another discount promotion with diffent period period date ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const promotion_data2 = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_updated = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_updated = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const subject_email = '';
    const creation_status = 'Berhasil';

    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik save as draft
    await discountBasicInfoPage.createBasicInfoShopeeDiffDate(promotion_data);
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create Shopee discount basic info page and klik Lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data2);
    // complete add product and setup and click Lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1_updated,product2_updated);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1_updated,product2_updated);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Shopee 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lanjutkan draft from promotion list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product shopee discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2);
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // validate email for shopee creation success
    await mailtrapPage.verifyPromotionCreation(subject_email, promotion_data, creation_status);
    // Verify data in promotion list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify promotion has been created in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data);
    // click lihat detail
    await promotionPage.clickLihatDetail();
    //verify produk success dalam promosi
    await detailPromoProduct.verifyProductDicountInList(product1,product2);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    //delete discount promotion 1 shopee
    await promotionPage.deleteSinglePromotion(promotion_data);
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // verify data promotion2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Delete promotion2
    await promotionPage.deleteSinglePromotion(promotion_data);
});