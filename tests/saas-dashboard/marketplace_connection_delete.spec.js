const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    landingPage = saaSDashboard.getLandingPage();
    homePage = saaSDashboard.getHomePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    await loginPage.goToLoginPage();
});

test.skip('Tokopedia Delete - Cant Delete Connection if have active promotion ( tags: @melaka-jobs)', async ({page})=>
{
    // test data
    const marketplace = {name:'Tokopedia',shop_name:'',url:''}
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // Complete add tokopedia with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountPercentage(product1, product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount();
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete tokopedia connection
    await mpConnectionPage.deleteConnection(marketplace);
    // Validate Delete has been failed
    await mpConnectionPage.validateDeleteFailedActivePromotion(marketplace)
    // Access to promotion page
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    await promotionPage.deleteSinglePromotion()
});

test.skip('Shopee Delete - Cant Delete Connection if have active promotion ( tags: @melaka-jobs)', async ({page})=>
{
    // test data
    const marketplace = {name:'Shopee',shop_name:'',url:''}
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}
    const product1 = {product_name:'Produk A', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}
    const product2 = {product_name:'Produk B', product_sku:'', product_stock:'',product_price:'', product_variant:'', product_promotion_stock:'', product_nominal_discount:'', product_limit_transaction:'', product_status: true, product_variant_list:[]}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // Complete create tokopedia discount basic info page and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // Complete add tokopedia with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountPercentage(product1, product2);
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount();
    // verify promotion detail
    await promotionPage.verifySinglePromotionData(promotion_data);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete shopee connection
    await mpConnectionPage.deleteConnection(marketplace);
    // Validate Delete has been failed
    await mpConnectionPage.validateDeleteFailedActivePromotion(marketplace)
    // Access to promotion page
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    await promotionPage.deleteSinglePromotion()
});

test('Validate Delete process - cancel delete ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'shopee', shop_name:'Adii Shoptest', url:'/shop/859209688'};


    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate Delete proccess and then cancel the process
    await mpConnectionPage.validateCancelDelete(shopee);
    // Validate Delete proccess and then cancel the process
    //await mpConnectionPage.validateCancelDelete(tokopedia);
});

test.skip('Tiktok connection - Validate Delete process - Cancel delete ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    // const tiktok; will be created later

    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();

    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();

    // Selecting action button of certain marketplace connection

    // Validate Delete proccess and then cancel the process
    await mpConnectionPage.validateCancelDelete(tiktok);

    // Validate Delete proccess and then cancel the process
    //await mpConnectionPage.validateCancelDelete(tokopedia);
});

/*test.skip('Tokopedia Delete - Delete tokopedia connection ( tags: @melaka-mp-connection @melaka-jobs)', async ({page})=>
{
    const marketplace = {name:'Tokopedia',shop_name:'',url:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete tokopedia connection
    await mpConnectionPage.deleteConnection(marketplace);
    await mpConnectionPage.clickHapusOnPopUpDelete();
    // Validate Delete has been success
    await mpConnectionPage.validateDeleteSuccess();
    // Access to promotion page list
    await homePage.goToMyPromotionMenu();
    // validate there is no tokopedia promotion
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
});*/

/*
test.skip('Shopee Delete - Delete shopee connection ( tags: @melaka-mp-connection @melaka-jobs)', async ({page})=>
{
    const marketplace = {name:'Shopee',shop_name:'',url:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete shopee connection
    await mpConnectionPage.deleteConnection(marketplace);
    await mpConnectionPage.clickHapusOnPopUpDelete();
    // Validate Delete has been success
    await mpConnectionPage.validateDeleteSuccess();
    // Access to promotion page list
    await homePage.goToMyPromotionMenu();
    // validate there is no shopee promotion
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
});*/