const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, landingPage, loginPage, homePage, mpConnectionPage

// ini pake tag @e2e-conn
// file addshopee addtiktok,addtokped,delete,expired ini sama tagnya dan bisa palarel

test.describe.configure({ mode: 'parallel' });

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

test.skip("Tokopedia Delete - Can't Delete Connection if have active promotion ( tags: @melaka-jobs)", async ({page})=>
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
    await mpConnectionPage.connectionDeletion(marketplace, 'hapus');
    // Validate Delete has been failed
    await mpConnectionPage.validateDeleteFailedActivePromotion(marketplace)
    // Access to promotion page
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
    await promotionPage.deleteSinglePromotion()
});

test.skip("Shopee Delete - Can't Delete Connection if have active promotion ( tags: @melaka-jobs)", async ({page})=>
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
    await mpConnectionPage.connectionDeletion(marketplace, 'hapus');
    // Validate Delete has been failed
    await mpConnectionPage.validateDeleteFailedActivePromotion(marketplace)
    // Access to promotion page
    await homePage.goToMyPromotionMenu();
    // search selected promotion, click delete
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
    await promotionPage.deleteSinglePromotion()
});

test('[Defect - SAAS-13631] Validate Delete process - Batalkan ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * 
     */

    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'Shopee', shop_name:'Adii Shop', url:'/shop/859209688'};

    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();

    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate how many connected stores
    await mpConnectionPage.validateTotalConnectedStores();
    // Validate Delete proccess and then cancel the process for Tokopedia, Shopee and TikTok
    await mpConnectionPage.connectionDeletion('tokopedia', 'batalkan');
    await mpConnectionPage.connectionDeletion('shopee', 'batalkan');
});

test('[splitted] Validate Delete process - Batalkan ( tags:@e2e-conn @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    /**
     * 
     */

    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'Shopee', shop_name:'Adii Shop', url:'/shop/859209688'};

    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();

    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate how many connected stores
    await mpConnectionPage.validateTotalConnectedStores();
    // Validate Delete proccess and then cancel the process for Tokopedia, Shopee and TikTok
    await mpConnectionPage.connectionDeletion('tokopedia', 'batalkan');
    await mpConnectionPage.connectionSplitDeletion('shopee', 'batalkan');
});

test.skip('Tokopedia Delete - Delete tokopedia connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete tokopedia connection
    await mpConnectionPage.connectionDeletion(tokopedia, 'hapus');
    await mpConnectionPage.clickHapusOnPopUpDelete();
    // Validate Delete has been success
    await mpConnectionPage.validateDeleteSuccess();
    // Access to promotion page list
    await homePage.goToMyPromotionMenu();
    // validate there is no tokopedia promotion
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Tokopedia');
});

test.skip('Shopee Delete - Delete shopee connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee = {name:'shopee', shop_name:'Adii Shop', url:'/shop/859209688'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete shopee connection
    await mpConnectionPage.connectionDeletion(shopee, 'hapus');
    await mpConnectionPage.clickHapusOnPopUpDelete();
    // Validate Delete has been success
    await mpConnectionPage.validateDeleteSuccess();
    // Access to promotion page list
    await homePage.goToMyPromotionMenu();
    // validate there is no shopee promotion
    await promotionPage.filterBasedOnOnlineShopAndverifyListPromotion('Shopee');
});

test('Tiktok Delete - Delete Tiktok connection if user still connected ( tags: @e2e-conn @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    /**
     * 
     */

    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'hypetest50', connection_state:'connected'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate how many connected stores
    await mpConnectionPage.validateTotalConnectedStores();
    // Delete tiktok connection, if it still connected then close x icon, batalkan or arahkan ke tiktop shop seller center
    await mpConnectionPage.connectionDeletionTiktokConnected(tiktok, 'Close X Icon');
    await mpConnectionPage.connectionDeletionTiktokConnected(tiktok, 'Batalkan');
    await mpConnectionPage.connectionDeletionTiktokConnected(tiktok, 'Arahkan Ke TikTok Shop Seller Center');
});

test('Tiktok Delete - Delete Tiktok connection if user already expired ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    /**
     * 
     */

    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok =  {name:'TikTok Shop', shop_name:'Hypetest013', connection_state:'expired'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate how many connected stores
    await mpConnectionPage.validateTotalConnectedStores();
    // Delete Tiktok connection until batalkan only
    await mpConnectionPage.connectionDeletion('tiktok shop', 'batalkan');
});

test('[SAAS-8930] Tiktok Delete - Delete Tiktok connection if user unverified ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * validate unverified user cant delete tiktok
     * validate unverified user cant delete shopee
     * validate unverified user cant delete tokopedia
     */
    const account = {email:'akundummyunverified@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'Dummy Tiktok Unverified', connection_state:'connected'};

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate how many connected stores
    await mpConnectionPage.validateTotalConnectedStores();
    // Unverified user deletes connection
    await mpConnectionPage.connectionDeletionUnverified(tiktok);
});
