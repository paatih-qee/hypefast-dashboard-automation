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
});

test.skip('Discount - Create tokopedia discount and save to draft from add product then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft(product1,product2);
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoTokped();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateTokpedThenDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create shopee discount and save to draft from add product then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenDraft(product1, product2);
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoShopee();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateTokpedThenDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount and save to draft from add product then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenDraft();
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoMulti();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateTokpedThenDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount and save to draft from preview page then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto tokped 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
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
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoTokped();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateTokpedThenLanjutkan();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create shopee discount and save to draft from preview page then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Auto shopee 001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan(product1,product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // search selected promotion and click lihat detail
    // Verify the data in page basic info 
    await discountBasicInfoPage.validateBasicInfoShopee();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateShopeeThenLanjutkan();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount and save to draft from preview page then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan();
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoMulti();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify the data in page add info product
    await discountAddProductPage.validateCreateMultiThenLanjutkan();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Complete create tokopedia discount until add product and then verify progres bar ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan();
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // verify the data in basic info page without change any field
    await discountBasicInfoPage.validateBasicInfoTokped();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // verify the data in add product page 
    await discountAddProductPage.validateCreateTokpedThenLanjutkan();
    //click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Complete create shopee discount until add product and then verify progres bar ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan();
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // verify the data in basic info page without change any field
    await discountBasicInfoPage.validateBasicInfoShopee();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // verify the data in add product page 
    await discountAddProductPage.validateCreateShopeeThenLanjutkan();
    // click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Complete create tokped & shopee discount until add product and then verify progres bar ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenLanjutkan();
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // verify the data in basic info page without change any field
    await discountBasicInfoPage.validateBasicInfoMulti();
    // click add product progress bar
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // verify the data in add product page
    await discountAddProductPage.validateCreateMultiThenLanjutkan();
    // click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Complete create tokopedia discount until add product and then change channel selection in basic info ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft();
    // search selected promotion and click lanjutkan draft
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // Change channel selection to shopee
    await discountBasicInfoPage.basicInfoChangeTokpedToShopee();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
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

test.skip('Discount - Complete create shopee discount until add product and then change channel selection in basic info ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductShopeeThenDraft();
    // search selected promotion and click lanjutkan draft
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // Change channel selection to tokopedia
    await discountBasicInfoPage.basicInfoChangeShopeeToTokped();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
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

test.skip('Discount - Complete create tokped & shopee discount until add product and then change channel selection in basic info ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenDraft();
    // search selected promotion and click lanjutkan draft
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // Change channel selection to tokopedia or shopee
    await discountBasicInfoPage.basicInfoChangeMultiToTokped();
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been seleccted before should be removed from the list
    await discountAddProductPage.validateEmptyProductList();
    // click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteShopeeFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Complete create tokopedia discount until add product and then change promotion period in basic info ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft();
    // search selected promotion and click lanjutkan draft
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // Change promotion date selection
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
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

test.skip('Discount - Complete create shopee discount until add product and then change promotion period in basic info ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductTokpedThenDraft();
    // search selected promotion and click lanjutkan draft
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // Change promotion date selection
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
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

test.skip('Discount - Complete create tokped & shopee discount until add product and then change promotion period in basic info ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee product and complete the setup and klik save as draft from add product page
    await discountAddProductPage.completeAddProductMultiThenDraft();
    // search selected promotion and click lanjutkan draft
    // Click basic info progres bar
    await discountAddProductPage.addProductBasicInfoProgressBar();
    // Change promotion date selection
    // click Lanjutkan button
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // verify product that've been selected before should be removed from the list
    await discountAddProductPage.validateEmptyProductList();
    // click save as a draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount and verify add and remove product ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Verify Add and remove tokopedia product (add product-remove product-add another product)
    await discountAddProductPage.addAndRemoveTokpedProduct();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoTokped();
    // click add product progress bar 
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify add and remove data in page add info product
    await discountAddProductPage.validateAddAndRemoveTokpedProduct();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and verify add and remove product ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Verify Add and remove shopee product (add product-remove product-add another product)
    await discountAddProductPage.addAndRemoveShopeeProduct();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoShopee();
    // click add product progress bar 
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify add and remove data in page add info product
    await discountAddProductPage.validateAddAndRemoveShopeeProduct();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and verify add and remove product ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Verify Add and remove tokped & shopee product (add product-remove product-add another product)
    await discountAddProductPage.addAndRemoveMultiProduct();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search selected promotion and click lihat detail
    // Verify the data in page basic info
    await discountBasicInfoPage.validateBasicInfoMulti();
    // click add product progress bar 
    await discountBasicInfoPage.basicInfoAddProductProgressBar();
    // Verify add and remove data in page add info product
    await discountAddProductPage.validateAddAndRemoveMultiProduct();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount and verify add product popup page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // click add product & verify negative cases for add product popup
    await discountAddProductPage.validatePopUpAddProduct();
});

test.skip('Discount - Create shopee discount and verify negative cases for add product popup ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // click add product & verify negative cases for add product popup
    await discountAddProductPage.validatePopUpAddProduct();
});

test.skip('Discount - Create tokped & shopee discount and verify negative cases for add product popup ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // click add product & verify negative cases for add product popup
    await discountAddProductPage.validatePopUpAddProduct();
});

test.skip('Discount - Create tokopedia discount and verify bulk setting ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan();
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped(promotion_data);
    // verify setup using bulk setting
    await discountAddProductPage.bulkSetDiscountPercentage();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create shopee discount and verify bulk setting ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee();
    // verify setup using bulk setting
    await discountAddProductPage.bulkSetDiscountPercentage();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount and verify bulk setting ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti();
    // verify setup using bulk setting
    await discountAddProductPage.bulkSetDiscountPercentage();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount and verify bulk setting negative ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped();
    // verify setup using bulk setting using negative value and popup failed
    await discountAddProductPage.bulkSetNegativeValue();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create shopee discount and verify bulk setting negative ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee();
    // verify setup using bulk setting using negative value and popup failed
    await discountAddProductPage.bulkSetNegativeValue();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount and verify bulk setting negative ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti();
    // verify setup using bulk setting using negative value and popup failed
    await discountAddProductPage.bulkSetMultiNegativeValue();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteShopeeFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount and verify single setting ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped();
    // verify setup using single setting
    await discountAddProductPage.validateSingleSettingTokped();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create shopee discount and verify single setting ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee();
    // verify setup using single setting
    await discountAddProductPage.validateSingleSettingShopee();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount and verify single setting ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti();
    // verify setup using single setting
    await discountAddProductPage.validateSingleSettingMulti();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteShopeeFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount and verify single setting negative value ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia products
    await discountAddProductPage.addProductsTokped();
    // verify setup using single setting negative value
    await discountAddProductPage.validateSingleSettingNegative();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create shopee discount and verify single setting negative value ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee products
    await discountAddProductPage.addProductsShopee();
    // verify setup using single setting negative value
    await discountAddProductPage.validateSingleSettingNegative();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount and verify single setting negative value ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokped & shopee products
    await discountAddProductPage.addProductsMulti();
    // verify setup using single setting negative value
    await discountAddProductPage.validateSingleSettingMultiNegative();
    // click save as draft
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data 
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete shopee
    await promotionPage.deleteShopeeFromMultiMarketplacePromotion(promotionPage);
    // delete the promotion from multi promotion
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

