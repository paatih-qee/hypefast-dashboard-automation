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

test.skip('Discount - Create tokopedia discount and validate the data ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokopedia discount basic info page and klik lanjutkan
    // Complete add tokopedia product and complete the setup and klik lanjutkan
    // Click Lanjutkan button
    // verify popup and click lanjutkan & back to page view
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create shopee discount basic info page and klik lanjutkan
    // Complete add shopee product and complete the setup and klik lanjutkan
    // Click Lanjutkan button
    // verify popup and click lanjutkan & back to page view
    // search selected promotion, click lihat detail
    // verify promotion detail
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount ( tags: @melaka-create-discount-trx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    // Click Lanjutkan button
    // verify popup and click lanjutkan & back to page view
    // search selected promotion, click lihat detail tokopedia product
    // verify promotion detail
    // search selected promotion, click lihat detail shopee product
    // verify promotion detail
    // search selected promotion, click delete
});
