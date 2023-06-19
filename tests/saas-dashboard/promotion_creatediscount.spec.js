const {test} = require('@playwright/test');
const { DiscountAddProductPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountAddProductPage');
const { DiscountPreviewPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountPreviewPage');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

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
    detailPromoProduct = saasDashboard.getDetailPromotionProduct();
    detailPromoLaporan = saasDashboard.getDetailPromotionLaporan();
    detailPromoProduct = saasDashboard.getDetailPromotionProduct();
    env = process.env.ENV;
    email_shopee = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    password_shopee = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
});

test('Discount - Create tokopedia discount with discount percentage ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto ban 016623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto ban 026623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountPercentage(product1, product2);
    // verify perview page and click buat promosi & back to promotion list
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    // await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount with discount percentage ( tags: @melaka-discount @melaka-create-discount-trx @melaka-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const varian1_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian1_product2 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian1_product3 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian2_product3 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'shopee variant 0311001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountPercentageVariant(product1, product2, product3, varian1_product1, varian1_product2, varian1_product3, varian2_product3); //error saas-1507
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // Filter based on status on schedule
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details promotion product list
    await detailPromoProduct.verifyVariantDiscount(product1, product2, product3, varian1_product1, varian1_product2, varian1_product3, varian2_product3);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount with discount percentage ( tags:@flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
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
    // Complete add shopee with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductMultiDiscountPercentage(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_shopee, product1_tokped, product2_shopee, product2_tokped);
    // verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details promotion tokped
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokopedia discount with discount nominal single setting ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto new tokped 01020623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto tokped 020602', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokpedSingleSetting(product1,product2); // error saas-813 , saas-818
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    /*await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);*/
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    //await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount with discount nominal single setting ( tags: @melaka-discount @melaka-create-discount-trx @melaka-serial @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductShopeeSingleSetting(product1,product2); //error saas-813 & 808
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount with discount nominal single setting ( tags:add-disc @flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'auto poster mobil 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'auto poster mobil 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'auto poster mobil 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'auto poster mobil 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    test.slow();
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
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductMultiSingleSetting(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details promotion
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    // check shopee detail from multi
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    await detailPromoProduct.verifyProductDicountInList(product1_shopee, product2_shopee);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokopedia discount - add and remove product ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Auto tokped 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete tokopedia and remove product then click lanjutkan
    await discountAddProductPage.addProductAddAndRemoveTokpedComplete(product1,product2,product3);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2, product3);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    /*await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2, product3);*/
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    //await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount - add and remove product ( tags: @melaka-discount @melaka-create-discount-trx @melaka-serial @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Auto shopee 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete shopee and remove product then click lanjutkan
    await discountAddProductPage.addProductAddAndRemoveShopeeComplete(product1, product2, product3);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2, product3);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.searchPromotion(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount - add and remove product ( tags: @multi-disc @flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'auto termos 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'auto termos 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'auto termos 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'auto termos 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_tokped = {product_name:'auto termos 862303',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_shopee = {product_name:'auto termos 862303',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    // access to login page from landing page
    test.slow();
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
    // Complete shopee add tokopedia and remove product then click lanjutkan
    await discountAddProductPage.addProductAddAndRemoveMultiComplete(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee);
    // verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See tokped details promotion
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    //see shopee details
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_shopee, product2_shopee);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokopedia discount with discount nominal & no limit stock ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto ban 036623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto ban 046623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia with bulk setting discount nominal and no limit stock then click lanjutkan
    await discountAddProductPage.addProductTokpedBulkSettingNominalNoLimit(product1, product2); //error Saas-813 & 808
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.searchPromotion(promotion_data);
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    /*await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);*/
    // Back to promotion list
    // await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    // await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount with discount percentage & no limit stock ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto rantang 016623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto rantang 026623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add tokopedia with bulk setting discount percentage and no limit stock then click lanjutkan
    await discountAddProductPage.addProductTokpedBulkSettingPercentageNoLimit(product1,product2); //error Saas-813 & 808
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1,product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    /*await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);*/
    // Back to promotion list
    // await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    // await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount with discount nominal & no limit stock ( tags: @melaka-discount @melaka-create-discount-trx @melaka-promotion-production @melaka-regression-discount-shopee-serial @melaka-smoke-test-shopee-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add shopee with bulk setting discount nominal and no limit stock then click lanjutkan
    await discountAddProductPage.addProductShopeeBulkSettingNominalNoLimit(product1,product2); //error saas-813 & 808
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // search
    await promotionPage.searchPromotion(promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // search
    await promotionPage.searchPromotion(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount with discount percentage & no limit stock ( tags: @melaka-discount @melaka-create-discount-trx @melaka-smoke-test-shopee-serial-discount @melaka-promotion-production @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email_shopee, password_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee with bulk setting discount percentage and no limit stock then click lanjutkan
    await discountAddProductPage.addProductShopeeBulkSettingPercentageNoLimit(product1,product2); //error saas 808 & 813
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // search
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.searchPromotion(promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // search
    await promotionPage.searchPromotion(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount with discount nominal & no limit stock ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    test.slow();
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
    // Complete add tokopedia & shopee with bulk setting discount nominal and no limit stock then click lanjutkan
    await discountAddProductPage.addProductMultiBulkSettingNominalNoLimit(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details tokped promotion
    await promotionPage.checkDetailTokpedMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    //see shopee details
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokped & shopee discount with discount percentage & no limit stock ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    test.slow();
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
    // Complete add tokopedia & shopee with bulk setting discount percentage and no limit stock then click lanjutkan
    await discountAddProductPage.addProductMultiBulkSettingPercentageNoLimit(product1_tokped, product1_shopee, product2_tokped,product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped,product2_shopee);
    // verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details promotion
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    //see shopee details
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    await detailPromoProduct.verifyProductDicountInList(product1_shopee, product2_shopee);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokopedia discount setting with bulk then change the value with single setting ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto rantang 036623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto rantang 046623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add tokopedia setting with bulk then change the value with single setting
    await discountAddProductPage.addProductTokpedBulkChangeBySingle(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    /*await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);*/
    // Back to promotion list
    // await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    // await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokopedia discount with single setting, then change with bulk setting ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto poster 016623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto poster 026623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add tokopedia with single setting, then change with bulk setting
    await discountAddProductPage.addProductTokpedSingleSettingChangeByBulk(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    /*await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);*/
    // Back to promotion list
    // await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    // await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount setting with bulk then change the value with single setting ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-shopee-serial @melaka-smoke-test-shopee-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add shopee setting with bulk then change the value with single setting
    await discountAddProductPage.addProductShopeeBulkChangeBySingle(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount with single setting, then change with bulk setting ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-shopee-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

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
    // Complete add shopee with single setting, then change with bulk setting
    await discountAddProductPage.addProductShopeeSingleSettingChangeByBulk(product1,product2); //error saas 813 & 808
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount setting with bulk then change the value with single setting ( tags: @multi-disc @multi-disc @flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'auto mangkok 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'auto mangkok 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'auto mangkok 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'auto mangkok 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    test.slow();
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
    // Complete add tokopedia & shopee setting with bulk then change the value with single setting
    await discountAddProductPage.addProductMultiBulkChangeBySingle(product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped,product1_shopee,product2_tokped,product2_shopee);
    /// verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details promotion
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    //see shopee details
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    await detailPromoProduct.verifyProductDicountInList(product1_shopee, product2_shopee);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokped & shopee single setting, then change with bulk setting ( tags: @flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'auto kaos 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'auto kaos 862301',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'auto kaos 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'auto kaos 862302',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}

    test.slow();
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
    // Complete add tokopedia & shopee single setting, then change with bulk setting
    await discountAddProductPage.addProductMultiSingleSettingChangeByBulk(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    /// verify promotion detail for multi
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details promotion
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    //see shopee details
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    await detailPromoProduct.verifyProductDicountInList(product1_shopee, product2_shopee);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});

test('Discount - Create tokopedia discount - failed and validate email ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto tokped 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto tokped 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Auto tokped 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1a = {product_name:'Auto tokped 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2a = {product_name:'Auto tokped 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3a = {product_name:'Auto tokped 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const creation_status = 'Gagal';
    const subject_email = '';

    test.slow();
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped discount basic info page and klik lanjutkan (discount name : tokopedia partial success)
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // complete add product tokped a , b , c and setup save as draft
    await discountAddProductPage.addProductsTokpedComplete1(product1,product2,product3);
    await discountAddProductPage.addProductClickDraft();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan (discount name : tokopedia success)
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data2);
    // complete add product tokped a, b , c complete the setup and lanjutkan
    await discountAddProductPage.addProductsTokpedComplete1(product1a,product2a,product3a);
    await discountAddProductPage.addProductClickLanjutkan();
    // verify preview page and click lanjutkan & back to page list view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data2,product1a,product2a,product3a);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Shopee 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // Search for draft promotion 1
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // validate discount shopee promotion 1
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Click lanjutkan draft
    await promotionPage.clickLanjutkanDraft();
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product tokped discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2); //Error Saas-1374
    await discountAddProductPage.addProductClickLanjutkan();
    // preview page no data available
    await discountPreviewPage.previewUnavailableProduct(product1, product2);  //error saas-1393 & 1394 , change expectation
    // Verify data in draft list and validate data is moved to draft
    await homePage.goToMyPromotionMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on shopee online shop
    //await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // verify promotion detail promotion data 2
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data2);
});

// test case no longer valid
test('Discount - Create shopee discount - failed and validate email ( tags: @melaka-discount @melaka-create-discount-trx)', async ({page})=>
{
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Auto shopee 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product1a = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2a = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3a = {product_name:'Auto shopee 231001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const creation_status = 'Gagal';
    const subject_email = '';

    test.slow();
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan (discount name : shopee partial success)
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // complete add product shopee a , b , c and setup save as draft
    await discountAddProductPage.addProductsTokpedComplete1(product1,product2,product3);
    await discountAddProductPage.addProductClickDraft();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan (discount name : shopee success)
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data2);
    // complete add product shopee a, b , c complete the setup and lanjutkan
    await discountAddProductPage.addProductsTokpedComplete1(product1a,product2a,product3a);
    await discountAddProductPage.addProductClickLanjutkan();
    // verify preview page and click lanjutkan & back to page list view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data2,product1a,product2a,product3a);
    // Filter based on promotion status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // validate discount Shopee 2 in promotion list
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // search for draft promotion 1
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // validate discount shopee promotion 1
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Click lanjutkan draft
    await promotionPage.clickLanjutkanDraft();
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product shopee discount
    await discountAddProductPage.validateAddProductSingleMarketplace(product1, product2); //Error Saas-1374
    await discountAddProductPage.addProductClickLanjutkan();
    // preview page no data available
    await discountPreviewPage.previewUnavailableProduct(product1, product2);  //error saas-1393 & 1394 , change expectation
    // Verify data in draft list and validate data is moved to draft
    await homePage.goToMyPromotionMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on shopee online shop
    //await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // verify promotion detail promotion data 2
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data2);
});

test.skip('Discount - Create tokped & shopee discount - failed and validate email ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:['Tokopedia','Shopee'], promotion_type:'Diskon', promotion_status:''}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:['Tokopedia','Shopee'], promotion_type:'Diskon', promotion_status:''}
    const product1_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const creation_status_tokopedia = 'Gagal';
    const subject_email_tokopedia = '';
    const creation_status_shopee = 'Gagal';
    const subject_email_shopee = '';

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan (discount name : multi failed)
    await discountBasicInfoPage.createBasicInfoMulti(promotion_data);
    // complete add product tokped a , b  and setup save as draft
    await discountAddProductPage.addProductsMultiComplete1(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan (discount name : multi success)
    await discountBasicInfoPage.createBasicInfoMulti(promotion_data2);
    // complete add product tokped & shopee a, b , complete the setup and lanjutkan
    await discountAddProductPage.addProductsMultiComplete2Failed(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.completeMulti2(promotion_data2);
    //validate discount multi 2
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // search for draft tokped & shopee
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // validate multi promotion list
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // Click lanjutkan draft
    await promotionPage.clickLanjutkanDraft();
    // Click Lanjutkan Button from basic info page
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    //validate add product Multi discount
    await discountAddProductPage.validateAddProductMultiMarketplace(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // complete the discount
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify preview page and click lanjutkan & back to page
    await discountPreviewPage.completeMulti1(promotion_data);
    // validate email for tokopedia failed creation discount
    await mailtrapPage.verifyPromotionCreation(subject_email_tokopedia, promotion_data, creation_status_tokopedia);
    // validate email for shopee failed creation discount
    await mailtrapPage.verifyPromotionCreation(subject_email_shopee, promotion_data, creation_status_shopee);
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Verify data in promotion list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify promotion detail for multi
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data);
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
    // Verify data in promotion list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify promotion detail for multi 2
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data2);
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Create tokopedia discount partial success and validate email ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //lanjutkan draft belum bisa
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:''}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const total_failed_product = '1';
    const total_product = '2';
    const creation_status = 'Berhasil Sebagian';
    const subject_email = '';

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped discount basic info page and klik lanjutkan (discount name : tokopedia partial success)
    await discountBasicInfoPage.createBasicInfoTokopedia(promotion_data);
    // complete add product tokped a , b , c and setup save as draft
    await discountAddProductPage.addProductsTokpedComplete1(product1, product2, product3);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokpedia discount basic info page and klik lanjutkan (discount name : tokopedia success)
    await discountBasicInfoPage.createBasicInfoTokopedia(promotion_data2);
    // complete add product tokped a, b complete the setup and lanjutkan
    await discountAddProductPage.addProductsTokpedComplete2Partial(product1,product2);
    // verify preview page and click lanjutkan & back to page list view
    await discountPreviewPage.completeTokped2(promotion_data2);
    // search for draft tokopedia promotion 1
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
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // Filter based on tokopedia online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    // verify promotion detail promotion data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product3);
    // verify produk gagal dalam promosi
    await detailPromoProduct.verifyProductFailed(product1, total_failed_product, total_product);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion();
    // verify promotion detail promotion data 2
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data2);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1,product2);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion();
});

test.skip('Discount - Create shopee discount partial success and validate email ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //Lanjutkan draft not done yet
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product3 = {product_name:'Produk C', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const subject_email = '';
    const creation_status = 'Gagal';

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan (discount name : shopee partial success)
    await discountBasicInfoPage.createBasicInfoShopee(promotion_data);
    // complete add product shopee a , b , c and setup save as draft
    await discountAddProductPage.addProductsShopeeComplete1(product1, product2, product3);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create shopee discount basic info page and klik lanjutkan (discount name : shopee success)
    await discountBasicInfoPage.createBasicInfoShopee(promotion_data2);
    // complete add product shopee a, b complete the setup and lanjutkan
    await discountAddProductPage.addProductsShopeeComplete2Partial(product1,product2);
    // verify preview page and click lanjutkan & back to page list view
    await discountPreviewPage.completeShopee2(promotion_data2);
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
    // verify promotion detail promotion data 2
    await promotionPage.verifySinglePromotionData(promotion_data2);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data2);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1,product2);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion();
});

// remove tags, tc no longer valid
test.skip('Discount - Create tokped & shopee discount partial success and validate email ( tags: )', async ({page})=>
{
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:['Tokopedia','Shopee'], promotion_type:'Diskon', promotion_status:''}
    const promotion_data2 = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:['Tokopedia','Shopee'], promotion_type:'Diskon', promotion_status:''}
    const product1_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_tokped = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product3_shopee = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const total_failed_product = '1';
    const total_product = '2';
    const creation_status_tokopedia = 'Berhasil Sebagian';
    const subject_email_tokopedia = '';
    const creation_status_shopee = 'Gagal';
    const subject_email_shopee = '';

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan (discount name : multi partial success)
    await discountBasicInfoPage.createBasicInfoMulti(promotion_data);
    // complete add product tokped & shopee a , b , c and setup save as draft
    await discountAddProductPage.addProductsMultiComplete1(product1_tokped, product1_shopee, product2_tokped, product2_shopee, product3_tokped, product3_shopee);
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokped & shopee discount basic info page and klik lanjutkan (discount name : multi success)
    await discountBasicInfoPage.createBasicInfoMulti(promotion_data2);
    // complete add product tokped & shopee a, b complete the setup and lanjutkan
    await discountAddProductPage.addProductsMultiComplete2Partial(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.completeMulti2(promotion_data2);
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
    // validate email for Shopee creation failed
    await mailtrapPage.verifyPromotionCreation(subject_email_shopee, promotion_data, creation_status_shopee);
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
    // Filter by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Filter based on shopee online shop
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    // validate the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    //delete draft promotion 1
    await promotionPage.deleteSinglePromotion(promotion_data);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
    // verify promotion detail for multi
    await promotionPage.verifyMultiplePromotionData(promotion_data2);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data2);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped,product2_tokped);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // delete tokped from list
    await promotionPage.deleteTokopediaFromMultiMarketplacePromotion(promotion_data2);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_shopee,product2_shopee);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // delete the other marketplace from bundle
    await promotionPage.deleteSinglePromotion();
});

test('Discount - Create tokopedia discount with variant and then deactive variant ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const varian1_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"500",product_limit_transaction:'5', product_status:true}
    const varian2_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"500",product_limit_transaction:'5', product_status:true}
    const varian3_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"500",product_limit_transaction:'5', product_status:true}
    const varian4_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"500",product_limit_transaction:'5', product_status:true}
    const product1 = {product_name:'tokped products 2701',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_variant_list:[varian1_product1,varian2_product1,varian3_product1,varian4_product1]}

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
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia with variant
    await discountAddProductPage.addProductsVariant(product1, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // deactive some of variant
    await discountAddProductPage.deactiveVariantAndValidate(product1, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewTokpedWithVariant(promotion_data, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokopedia discount with variant and then delete variant ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    // test case no more valid, variant cant be deleted from promotion list
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'tokped products 2701',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_variant_list:[varian1_product1,varian2_product1,varian3_product1,varian4_product1]}
    const varian1_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'5', product_nominal_discount:'10000',product_limit_transaction:'10', product_status:true}
    const varian2_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'5', product_nominal_discount:'10000',product_limit_transaction:'10', product_status:true}
    const varian3_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'5', product_nominal_discount:'10000',product_limit_transaction:'10', product_status:true}
    const varian4_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'5', product_nominal_discount:'10000',product_limit_transaction:'10', product_status:true}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia with variant
    await discountAddProductPage.addProductsVariant(product1);
    // deactive some of variant
    await discountAddProductPage.deleteVariantAndValidate(product1);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewTokpedWithVariant(promotion_data, product1);
    /// verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount with variant and then deactive variant ( tags: @flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const varian1_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian2_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian3_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian4_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const product1 = {product_name:'shopee products 2701',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_variant_list:[varian1_product1,varian2_product1,varian3_product1,varian4_product1]}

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
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee with variant
    await discountAddProductPage.addProductsVariant(product1, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // deactive some of variant
    await discountAddProductPage.deactiveVariantAndValidate(product1, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewShopeeWithVariant(promotion_data, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // search product
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.searchPromotion(promotion_data);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test.skip('Discount - Create tokped & shopee discount with variant and then deactive variant ( tags: @melaka-discount @melaka-create-discount-trx )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const varian1_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian2_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian3_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian4_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const product1 = {product_name:'Multi 2701',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_variant_list:[varian1_product1,varian2_product1,varian3_product1,varian4_product1]}
    const varian1_product2 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian2_product2 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian3_product2 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian4_product2 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const product2 = {product_name:'Multi 2701',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_variant_list:[varian1_product2,varian2_product2,varian3_product2,varian4_product2]}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createBasicInfoMulti(promotion_data);
    // Complete add shopee with variant
    await discountAddProductPage.addProductsVariant(product1, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // deactive some of variant
    await discountAddProductPage.deactiveVariantAndValidate(product1, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewShopeeWithVariant(promotion_data, varian1_product1, varian2_product1, varian3_product1, varian4_product1, product1);
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1);
    // Back to promotion list
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion();
});

test('Discount - Create tokopedia discount with discount nominal and validate email ( tags:@test-tokped @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1 = {product_name:'auto poster 036623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'auto poster 046623', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const subject_email = "[Melaka] " + await promotion_data.marketplace_name + " - Promosi " + '"' +await promotion_data.promotion_name + '"' +" selesai diproses!";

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
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountNominal(product1,product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount(promotion_data,product1,product2);
    // validate email success for tokopedia
    await mailtrapPage.verifyPromotionCreation(subject_email, promotion_data, 'Berhasil');
    // Go to login page
    /*await loginPage.goToLoginPage(); // this only until checking email, detail checking already on other story
    //await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // verify promotion detail on promotion list page
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);*/
    // View details ikhtisar & grafik
    /*await detailPromoLaporan.validateNoIkhtisarData();
    await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1, product2);*/
    // Back to promotion list
    // await homePage.goToPromotionOnlineStoreMenu();
    // search selected promotion, click delete
    // await promotionPage.deleteSinglePromotion(promotion_data)
});

test('Discount - Create shopee discount with discount nominal and validate email ( tags: @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Dijadwalkan', promotion_list_start_time:'', promotion_list_end_time:''}
    const varian1_product1 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const varian1_product2 = {product_name:'',product_sku:'',product_stock:'', product_price:'', product_promotion_stock:'', product_nominal_discount:"",product_limit_transaction:'', product_status:true}
    const product1 = {product_name:'Auto shopee 221001', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Auto shopee 221002', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const subject_email = "[Melaka] " + await promotion_data.marketplace_name + " - Promosi " + '"' +await promotion_data.promotion_name + '"' +" selesai diproses!";
    const creation_status = 'Berhasil';

    test.slow();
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
    // Complete create shopee discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountNominal(product1, product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount(promotion_data, product1, product2);
    // validate email success for shopee
    await mailtrapPage.verifyPromotionCreation(subject_email, promotion_data, 'Berhasil');
    // Go to login page
    await loginPage.goToLoginPage();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // filter data by status
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // See details promotion
    await promotionPage.clickLihatDetail();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    //await detailPromoProduct.verifyProductDicountInList(product1, product2, varian1_product1, varian1_product2);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount with discount nominal and validate email ( tags:@flacky-discount @melaka-discount @melaka-create-discount-trx @melaka-regression-discount-serial @melaka-serial)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:await randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:'', promotion_list_start_time:'', promotion_list_end_time:''}
    const product1_tokped = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product1_shopee = {product_name:'Multi product 251001',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_tokped = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const product2_shopee = {product_name:'Multi product 251002',product_sku:'',product_stock:'', product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:''}
    const creation_status_tokopedia = 'Berhasil';
    const subject_email_tokopedia = "[Melaka] Tokopedia - Promosi " + '"' +await promotion_data.promotion_name + '"' +" selesai diproses!";
    const creation_status_shopee = 'Berhasil';
    const subject_email_shopee = "[Melaka] Shopee - Promosi " + '"' +await promotion_data.promotion_name + '"' +" selesai diproses!";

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
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductMultiDiscountNominal(product1_tokped, product1_shopee, product2_tokped, product2_shopee);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount(promotion_data, product1_shopee, product1_tokped, product2_shopee, product2_tokped);
    // validate email success for tokopedia
    await mailtrapPage.verifyPromotionCreationMulti(subject_email_shopee, subject_email_tokopedia, promotion_data, 'Berhasil');
    // Go to login page
    await loginPage.goToLoginPage();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Filter based on status on schedule
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Dijadwalkan');
    // Filter based on promotion type
    //await promotionPage.filterBasedOnPromotionTypeAndverifyListPromotion('Diskon');
    // verify promotion detail for multi
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    // See details promotion tokped
    await promotionPage.checkDetailTokpedMulti();
    // View details promotion basic info
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_tokped, product2_tokped);
    //see shopee promotion detail
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.checkDetailShopeeMulti();
    await detailPromoLaporan.viewDetailPromotionDiscount(promotion_data);
    // View details ikhtisar & grafik
    //await detailPromoLaporan.validateNoIkhtisarData();
    //await detailPromoLaporan.validateNoGraphicData();
    // View details promotion product list
    await detailPromoProduct.verifyProductDicountInList(product1_shopee, product2_shopee);
    // Back to promotion list
    await homePage.goToPromotionOnlineStoreMenu();
    // delete tokped from list
    await promotionPage.verifyMultiplePromotionData(promotion_data);
    await promotionPage.deleteTokopediaAndThenShopee(promotion_data);
});
