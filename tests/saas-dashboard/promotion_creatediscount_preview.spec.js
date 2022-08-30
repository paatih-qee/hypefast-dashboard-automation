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

test.skip('Discount - Create tokopedia discount and validate basic info in preview page( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createTokpedThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan();
    // verify basic info section in preview page
    // click save as draft in page review
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and validate basic info in preview page( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createShopeeThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan();
    // verify basic info section in preview page
    // click save as draft in page review
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and validate basic info in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createMultiThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan();
    // verify basic info section in preview page
    // click save as draft in page review
    // search selected promotion, click delete
});

test.skip('Discount - Create tokopedia discount and validate progress bar for each page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createTokpedThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan();
    // click basic info page progress bar
    // verify basic info page
    // click add product progress bar
    // verify add product page
    // click preview page progress bar
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and validate progress bar for each page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}
    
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
    await discountBasicInfoPage.createShopeeThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan();
    // click basic info page progress bar
    // verify basic info page
    // click add product progress bar
    // verify add product page
    // click preview page progress bar
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and validate progress bar for each page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createMultiThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan();
    // click basic info page progress bar
    // verify basic info page
    // click add product progress bar
    // verify add product page
    // click preview page progress bar
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create tokopedia discount and validate product list in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createTokpedThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductTokpedThenLanjutkan();
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and validate product list in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createShopeeThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductShopeeThenLanjutkan();
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and validate product list in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}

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
    await discountBasicInfoPage.createMultiThenLanjutkan(discount_data);
    // Complete add tokpedia product and complete the setup and klik lanjutkan
    await discountAddProductPage.completeAddProductMultiThenLanjutkan();
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});

test.skip('Discount - Create discount & validate empty search in preview page ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    //test data
    const discount_data = {discount_promotion_name:randomizer.RandomDiscountName()}
    
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete create tokped & shopee discount basic info page and klik lanjutkan
    // Complete add tokped & shopee product and complete the setup and klik lanjutkan
    // validate search product in product list, and validate the data
    // click save as draft
    // search selected promotion, click delete
});


