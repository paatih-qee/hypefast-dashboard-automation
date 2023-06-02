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

test('Discount - Create tokopedia discount and validate basic info in preview page( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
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
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1,product2);
    // verify basic info section in preview page
    await discountPreviewPage.previewValidateTokped(promotion_data,product1,product2)
    // click save as draft in page review
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and validate basic info in preview page( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1,product2);
    // verify basic info section in preview page
    await discountPreviewPage.previewValidateShopee(promotion_data,product1,product2);
    // click save as draft in page review
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and validate basic info in preview page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify basic info section in preview page
    await discountPreviewPage.previewValidateMulti(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // click save as draft in page review
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and validate progress bar for each page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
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
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1,product2);
    // click add product progress bar
    await discountPreviewPage.previewAddProductProgressbar();
    await discountAddProductPage.addProductClickLanjutkan();
    // click basic info page progress bar
    await discountPreviewPage.previewBasicInfoProgressBar();
    // verify basic info page
    await discountBasicInfoPage.validateBasicInfoTokped(promotion_data);
    await discountBasicInfoPage.basicInfoClickLanjutkan()
    // click preview page progress bar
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

test('Discount - Create shopee discount and validate progress bar for each page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1,product2);
    // click add product progress bar
    await discountPreviewPage.previewAddProductProgressbar();
    await discountAddProductPage.addProductClickLanjutkan();
    // click basic info page progress bar
    await discountPreviewPage.previewBasicInfoProgressBar();
    // verify basic info page
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    await discountBasicInfoPage.basicInfoClickLanjutkan()
    // click preview page progress bar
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

test('Discount - Create tokped & shopee discount and validate progress bar for each page ( tags: @melaka-discount @melaka-create-discount-nontrx )', async ({page})=>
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // click add product progress bar
    await discountPreviewPage.previewAddProductProgressbar();
    await discountAddProductPage.addProductClickLanjutkan();
    // click basic info page progress bar
    await discountPreviewPage.previewBasicInfoProgressBar();
    // verify basic info page
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    await discountBasicInfoPage.basicInfoClickLanjutkan()
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete draft multi
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount and validate product list in preview page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}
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
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan(product1,product2);
    // validate search product in product list, and validate the data
    await discountPreviewPage.validatePreviewProductList(product1,product2);
    // click save as draft
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and validate product list in preview page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft'}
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1,product2);
    // validate search product in product list, and validate the data
    await discountPreviewPage.validatePreviewProductList(product1,product2);
    // click save as draft
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and validate product list in preview page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial)', async ({page})=>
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // validate search product in product list, and validate the data
    await discountPreviewPage.validatePreviewProductListMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // click save as draft
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete multi draft
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create discount & validate empty search in preview page ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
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
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // validate empty search on the preview product list
    await discountPreviewPage.validatePreviewProductListNotFound();
    // click save as draft
    await discountPreviewPage.previewClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});


