const {test} = require('@playwright/test');
const { DiscountAddProductPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountAddProductPage');
const { DiscountPreviewPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountPreviewPage');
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

test.skip('Discount - Create tokopedia discount with discount nominal ( tags: @melaka-create-discount-trx )', async ({page})=>
{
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
    await discountBasicInfoPage.createTokpedThenLanjutkan(); 
    // Complete add tokopedia with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountNominal();
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount();
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create tokopedia discount with discount percentage ( tags: @melaka-create-discount-trx )', async ({page})=>
{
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
    await discountBasicInfoPage.createTokpedThenLanjutkan(); 
    // Complete add tokopedia with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductTokopediaDiscountPercentage();
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteTokopediaDiscount();
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount with discount nominal ( tags: @melaka-create-discount-trx )', async ({page})=>
{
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
    await discountBasicInfoPage.createShopeeThenLanjutkan(); 
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountNominal();
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount();
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount with discount percentage ( tags: @melaka-create-discount-trx )', async ({page})=>
{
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
    await discountBasicInfoPage.createShopeeThenLanjutkan(); 
    // Complete add shopee with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductShopeeDiscountPercentage();
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteShopeeDiscount();
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount with discount nominal ( tags: @melaka-create-discount-trx )', async ({page})=>
{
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
    await discountBasicInfoPage.createMultiThenLanjutkan(); 
    // Complete add shopee with discount nominal and klik lanjutkan
    await discountAddProductPage.addProductMultiDiscountNominal();
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount();
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount with discount percentage ( tags: @melaka-create-discount-trx )', async ({page})=>
{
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
    await discountBasicInfoPage.createMultiThenLanjutkan(); 
    // Complete add shopee with discount percentage and klik lanjutkan
    await discountAddProductPage.addProductMultiDiscountPercentage();
    // verify popup and click lanjutkan & back to page view
    await discountPreviewPage.previewCompleteMultiDiscount();
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});


