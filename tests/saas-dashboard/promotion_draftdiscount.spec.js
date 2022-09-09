const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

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

test.skip('Discount - Create discount Tokopedia - Continue draft step 1 - Continue draft step 2 ( tags: @melaka-create-discount-trx )', async ({page})=>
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
    // Complete create tokopedia discount basic info page and klik save as draft
    await discountBasicInfoPage.createTokpedThenDraft(promotion_data);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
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
    await promotionPage.verifySinglePromotionData(promotion_data);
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
    await discountPreviewPage.previewValidateTokped(product1, product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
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
    await discountPreviewPage.previewCompleteTokopediaDiscount(product1,product2);
    // verify data in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete promotioon from the list
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Create Shopee discount - Continue draft step 1 - Continue draft step 2 ( tags: @melaka-create-discount-trx )', async ({page})=>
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
    // Complete create tokopedia discount basic info page and klik save as draft
    await discountBasicInfoPage.createShopeeThenDraft(promotion_data);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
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
    await promotionPage.verifySinglePromotionData(promotion_data);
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
    await discountPreviewPage.previewValidateShopee(product1, product2);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page Shopee discount
    await discountBasicInfoPage.validateBasicInfoShopee(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // validate add product page for shopee
    await discountAddProductPage.validateAddProductSingleMarketplace();
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewCompleteShopeeDiscount(product1,product2);
    // verify data in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete promotioon from the list
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Create Multi discount - Continue draft step 1 - Continue draft step 2 ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik save as draft
    await discountBasicInfoPage.createMultiThenDraft(promotion_data);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // Click Lanjutkan Draft from list
    await promotionPage.clickLanjutkanDraft();
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // complete add product and setup and click draft
    await discountAddProductPage.completeAddProductMultiThenDraft(product1,product2);
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info multi marketplace
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // validate from add product page
    await discountAddProductPage.validateAddProductMultiMarketplace();
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // verify the data in preview page
    await discountPreviewPage.previewValidateMulti(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // click save as draft from preview page
    await discountPreviewPage.previewClickDraft();
    // Verify data in draft list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // Click Lanjutkan from draft list
    await promotionPage.clickLanjutkanDraft();
    // validate basic info multi marketplace
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data);
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // validate from add product page
    await discountAddProductPage.validateAddProductMultiMarketplace();
    // Click lanjutkan button from add product page
    await discountAddProductPage.addProductClickLanjutkan();
    // complete the discount
    await discountPreviewPage.previewCompleteMultiDiscount(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify promotion detail for multi
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data);
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
});