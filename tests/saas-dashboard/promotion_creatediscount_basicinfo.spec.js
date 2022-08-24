const {test} = require('@playwright/test');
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
});

test.skip('Discount - Create tokopedia discount and save to draft from basic info then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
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
    // Create tokopedia discount and save to draft from basic info page
    await discountBasicInfoPage.createBasicInfoTokopedia();
    await discountBasicInfoPage.basicInfoClickDraft();
    // search and select the promotion , and click lanjutkan draft
    // Verify the data 
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and save to draft from basic info then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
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
    // Create shopee discount and save to draft from basic info page
    await discountBasicInfoPage.createBasicInfoShopee();
    await discountBasicInfoPage.basicInfoClickDraft();
    // search and select the promotion , and click lanjutkan draft
    // Verify the data 
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and save to draft from basic info then verify the data ( tags: @melaka-create-discount-nontrx )', async ({page})=>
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
    // Create tokopedia & shopee discount and save to draft from basic info page
    await discountBasicInfoPage.createBasicInfoMulti();
    await discountBasicInfoPage.basicInfoClickDraft();
    // search and select the promotion , and click lanjutkan draft
    // Verify the data 
    // search selected promotion, click delete
});

test.skip('Discount - Create tokopedia discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-create-discount-nontrx )', async ({page})=>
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
    // Create tokopedia discount and klik lanjutkan
    await discountBasicInfoPage.createBasicInfoTokopedia();
    await discountBasicInfoPage.basicInfoClickLanjutkan();
    // click save as draft from add product page
    // search and select the promotion , and click lanjutkan draft
    // Verify the data 
    // search selected promotion, click delete
});

test.skip('Discount - Create shopee discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // access to my promotion menu
    // Access to Create discount page
    // Create shopee discount and klik lanjutkan
    // click save as draft from add product page
    // search and select the promotion , and click lanjutkan draft
    // Verify the data 
    // search selected promotion, click delete
});

test.skip('Discount - Create tokped & shopee discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Create tokopedia discount and klik lanjutkan
    // click save as draft from add product page
    // search and select the promotion , and click lanjutkan draft
    // Verify the data 
    // search selected promotion, click delete
});

test.skip('Discount - verify negative cases in basic info page( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // verify negative cases for discount promotion name
    // verify negative cases for date period
});

test.skip('Discount - complete input basic info page then verify name progress info( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Create tokopedia discount and klik lanjutkan
    // click basic info progress bar from add product page
    // verify the page, and then click save as draft from basic info page
    // search selected promotion, click delete
});