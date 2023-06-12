const {test} = require('@playwright/test');
const { DiscountAddProductPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountAddProductPage');
const { DiscountPreviewPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountPreviewPage');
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
    discountBasicInfoPage = saasDashboard.getDiscountBasicInfoPage();
    discountAddProductPage = saasDashboard.getDiscountAddProductPage();
    discountPreviewPage = saasDashboard.getDiscountPreviewPage();
    env = process.env.ENV;
    email_shopee = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    password_shopee = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
});

test('Discount - Create tokopedia discount and save to draft from add product then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx, @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and save to draft from add product then verify the data ( tags:  @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1, product2);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and save to draft from add product then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenDraft(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // search selected promotion and click lihat detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft'); //lanjutkan draft not done yet
    // lanjutkan  draft
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data); // error saas-1390
    // click lanjutkan
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateTokpedThenDraft(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and save to draft from preview page then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1,product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // search selected promotion and click lihat detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // click lanjutkan
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateTokpedThenDraft(product1, product2);
    await homePage.goToMyPromotionMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and save to draft from preview page then verify the data ( tags:  @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1,product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // click lanjutkan
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateShopeeThenDraft(product1, product2);
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and save to draft from preview page then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // search draft, lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft'); //lanjutkan draft not done yet
    // lanjutkan  draft
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data); // error saas-1390
    // click lanjutkan
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateMultiThenDraft(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create tokopedia discount until add product and then verify progres bar ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1,product2);
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // verify the data in basic info page without change any field
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify the data in add product page
    await discountAddProductPage.validateEmptyProductList();
    //click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create shopee discount until add product and then verify progres bar ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-smoke-test-shopee-serial-discount @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1,product2);
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // verify the data in basic info page without change any field
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify the data in add product page
    await discountAddProductPage.validateEmptyProductList();
    // click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create tokped & shopee discount until add product and then verify progres bar ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // verify the data in basic info page without change any field
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify the data in add product page
    await discountAddProductPage.validateEmptyProductList();
    // click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create tokopedia discount until add product and then change channel selection in basic info ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // search selected promotion and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // validate info in basic info
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Change channel selection to shopee
    await discountBasicInfoPage.basicInfoChangeTokpedToShopee();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
    await discountAddProductPage.validateEmptyProductList(); //error saas-1399 & saas-1401
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create shopee discount until add product and then change channel selection in basic info ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1,product2);
    // search selected promotion and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // validate info in basic info
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Change channel selection to tokopedia
    await discountBasicInfoPage.basicInfoChangeShopeeToTokped(promotion_data);
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
    await discountAddProductPage.validateEmptyProductList(); //error saas-1399 & saas-1401
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create tokped & shopee discount until add product and then change channel selection in basic info ( tags: @melaka-discount @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenDraft(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // search selected promotion and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Click basic info progres bar
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data); //error saas-1399
    // Change channel selection to tokopedia or shopee
    await discountBasicInfoPage.basicInfoChangeMultiToTokped();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been seleccted before should be removed from the list
    await discountAddProductPage.validateEmptyProductList(); //error saas-1399 & 1401
    await homePage.goToMyPromotionMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create tokopedia discount until add product and then change promotion period in basic info ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // search selected promotion and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Click basic info progres bar
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // Change promotion date selection
    await discountBasicInfoPage.basicInfoChangePeriod();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
    await discountAddProductPage.validateEmptyProductList(); //error saas-1405
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create shopee discount until add product and then change promotion period in basic info ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1, product2);
    // search selected promotion and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // validate basic info
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Change promotion date selection
    await discountBasicInfoPage.basicInfoChangePeriod();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
    await discountAddProductPage.validateEmptyProductList(); //error saas-1405
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Complete create tokped & shopee discount until add product and then change promotion period in basic info ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenDraft(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // search selected promotion and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // validate basic info
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data); // error saas 1390
    // Change promotion date selection
    await discountBasicInfoPage.basicInfoChangePeriod();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
    await discountAddProductPage.validateEmptyProductList();
    await homePage.goToPromotionOnlineStoreMenu();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and verify add and remove product ( tags: @melaka-discount @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Auto tokped 03', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Verify Add and remove tokopedia product (add product-remove product-add another product)
    await discountAddProductPage.addAndRemoveTokpedProduct(product1, product2, product3);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion and click lihat detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify add and remove data in page add info product
    await discountAddProductPage.validateAddAndRemoveProduct(product1,product2); //error saas-1394
    // search the promotion on the list
    await homePage.goToMyPromotionMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and verify add and remove product ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'251001 shopee product', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Verify Add and remove shopee product (add product-remove product-add another product)
    await discountAddProductPage.addAndRemoveShopeeProduct(product1,product2,product3);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion and click lihat detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify add and remove data in page add info product
    await discountAddProductPage.validateAddAndRemoveProduct(product1,product2,product3); //error saas-1394
    // search the promotion on the list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and verify add and remove product ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_tokped = {product_name:'Multi product 251003',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_shopee = {product_name:'Multi product 251003',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Verify Add and remove tokped & shopee product (add product-remove product-add another product)
    await discountAddProductPage.addAndRemoveMultiProduct(product1_tokped,product1_shopee,product2_tokped,product2_shopee,product3_tokped,product3_shopee);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion and click lihat detail
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data); //error saas-1390
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // Verify add and remove data in page add info product
    //await discountAddProductPage.validateAddAndRemoveMultiProduct(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // search the promotion on the list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and verify add product popup page ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // click add product & verify negative cases for add product popup
    await discountAddProductPage.validatePopUpAddProduct();
});

test('Discount - Create shopee discount and verify negative cases for add product popup ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // click add product & verify negative cases for add product popup
    await discountAddProductPage.validatePopUpAddProduct();
});

test('Discount - Create tokped & shopee discount and verify negative cases for add product popup ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // click add product & verify negative cases for add product popup
    await discountAddProductPage.validatePopUpAddProduct();
});

test('Discount - Create tokopedia discount and verify bulk setting ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped(product1,product2);
    // verify setup using bulk setting
    await discountAddProductPage.bulkSetDiscountPercentage(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and verify bulk setting ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee(product1, product2);
    // verify setup using bulk setting
    await discountAddProductPage.bulkSetDiscountPercentage(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and verify bulk setting ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // verify setup using bulk setting
    await discountAddProductPage.bulkSetDiscountPercentage(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and verify bulk setting negative ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped(product1,product2);
    // verify setup using bulk setting using negative value and popup failed
    await discountAddProductPage.bulkSetNegativeValue(product1,product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and verify bulk setting negative ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee(product1, product2);
    // verify setup using bulk setting using negative value and popup failed
    await discountAddProductPage.bulkSetNegativeValue(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and verify bulk setting negative ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // verify setup using bulk setting using negative value and popup failed
    await discountAddProductPage.bulkSetMultiNegativeValue(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and verify single setting ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped(product1, product2);
    // verify setup using single setting
    await discountAddProductPage.validateSingleSettingTokped(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft(product1,product2);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and verify single setting ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee(product1, product2);
    // verify setup using single setting
    await discountAddProductPage.validateSingleSettingShopee(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and verify single setting ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // verify setup using single setting
    await discountAddProductPage.validateSingleSettingMulti(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and verify single setting negative value ( tags: @melaka-discount @melaka-create-discount-nontrx  @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped(product1,product2);
    // verify setup using single setting negative value
    await discountAddProductPage.validateSingleSettingNegative(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and verify single setting negative value ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee(product1, product2);
    // verify setup using single setting negative value
    await discountAddProductPage.validateSingleSettingNegative(product1, product2);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and verify single setting negative value ( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // verify setup using single setting negative value
    await discountAddProductPage.validateSingleSettingMultiNegative(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete draft multi
    await promotionPage.deleteSinglePromotion(promotion_data);
});

//tambahin test untuk validate page saat awal sebelum ditambahkan produk
//validate total produk
//validate button lanjutkan disable if product is empty
//validate add product and then delete all the product, button lanjutkan should be disabled

//tambahan case
/**
    complete create step 1
    step 2 click add product
    add 2 product( A & B)
    search for product A and then delete

    expeced ? how is the view for this search on the list?
 */

/*
    request to developer to decrease the ammount of maximum product that can be selected in pop up add product(50)

    create the test case automation to check maximum product that can be added
*/

