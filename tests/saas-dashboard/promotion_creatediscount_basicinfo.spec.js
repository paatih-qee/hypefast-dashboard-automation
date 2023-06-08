const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { DiscountAddProductPage } = require('../../pages/saas-dashboard/Promotion_Create_DiscountAddProductPage');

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
});

test('Discount - Create tokopedia discount and save to draft from basic info then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //testdata
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}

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
    // Create tokopedia discount and save to draft from basic info page
    await discountBasicInfoPage.createTokpedThenDraft(promotion_data);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and save to draft from basic info then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}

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
    // Create shopee discount and save to draft from basic info page
    await discountBasicInfoPage.createShopeeThenDraft(promotion_data);
    // search and select the promotion , and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and save to draft from basic info then verify the data ( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft'}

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
    // Create tokopedia & shopee discount and save to draft from basic info page
    await discountBasicInfoPage.createMultiThenDraft(promotion_data);
    // search and select the promotion , and click lanjutkan draft
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    await promotionPage.clickLanjutkanDraft();
    // Verify the data
    await discountBasicInfoPage.validateBasicInfoMulti(promotion_data); //error saas-1390
    // search the promotion on the list
    await homePage.goToPromotionOnlineStoreMenu();
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);

});

test('Discount - Create tokopedia discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}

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
    // Create tokopedia discount and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // click save as draft from add product page
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create shopee discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}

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
    // Create shopee discount and klik lanjutkan
    await discountBasicInfoPage.createShopeeThenLanjutkan(promotion_data);
    // click save as draft from add product page
    await discountAddProductPage.addProductClickDraft();
    /// search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);
});

test('Discount - Create tokped & shopee discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'Shopee, Tokopedia', promotion_type:'Diskon', promotion_status:'Draft', promotion_list_start_time:'', promotion_list_end_time:''}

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
    // Create tokped & shopee discount and klik lanjutkan
    await discountBasicInfoPage.createMultiThenLanjutkan(promotion_data);
    // click save as draft from add product page
    await discountAddProductPage.addProductClickDraft();
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // Verify the data
    await promotionPage.verifySinglePromotionData(promotion_data);
    // search selected promotion, click delete
    await promotionPage.deleteSinglePromotion(promotion_data);

});

test('Discount - verify basic info page( tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount)', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount page
    await promotionPage.createNewDiscount();
    // verify negative cases for discount promotion name
    await discountBasicInfoPage.validatePromotionName();
    // verify negative cases for date period
    await discountBasicInfoPage.validateDatePeriod();
    // verify negative cases for toko online selection
    await discountBasicInfoPage.validateOnlineShopSelection();
});

test('Discount - verify basic info progress bar after complete input basic info( tags: @melaka-discount @melaka-create-discount-nontrx , @melaka-regression-discount-serial )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'', promotion_end_time:'', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount
    await promotionPage.createNewDiscount();
    // Create tokopedia discount and klik lanjutkan
    await discountBasicInfoPage.createTokpedThenLanjutkan(promotion_data);
    // klik progress bar basic info
    await discountAddProductPage.addProductBasicInfoProgressBar();
});

test('[BUG SAAS-2195] Discount - verify basic info validate save as draft with empty period (tags: @melaka-discount @melaka-create-discount-nontrx @melaka-regression-discount-serial @melaka-smoke-test-serial-discount )', async ({page})=>
{
    //test data
    const promotion_data = {promotion_name:randomizer.RandomDiscountName(), promotion_start_time:'-', promotion_end_time:'-', marketplace_name:'', promotion_type:'Diskon', promotion_status:''}

    // access to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified email
    await loginPage.loginWithPromotionAccount();
    // access to my promotion menu
    await homePage.goToMyPromotionMenu();
    // access to promotion online store menu
    await homePage.goToPromotionOnlineStoreMenu();
    // Access to Create discount
    await promotionPage.createNewDiscount();
    // complete basic info with empty period and click save as draft
    await discountBasicInfoPage.createBasicInfoEmptyPeriod(promotion_data);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // klik lanjutkan draft
    await promotionPage.clickLanjutkanDraft();
    // validate basic info page and click save as draft
    await discountBasicInfoPage.validateBasicInfoEmptyPeriod(promotion_data);
    // search the promotion on the list
    await promotionPage.filterBasedOnStatusAndverifyListPromotion('Draft');
    // delete draft
    await promotionPage.deleteSinglePromotion(promotion_data);
});

//tambahan case untuk di validate lagi ke
/*
    user create sampai kelar step 1, kemudian save as draft, open selected promotion "lanjutkan draft" and klik lanjutkan button without change anything. user in step 2.[state1]

    user a open using same browser tab 2, and do click "lanjutkan draft" for same promotion, change some field and then click "lanjutkan" button, user in page 2[state2]
    [state2] user save as draft

    back to [state 1] continue complete the promotion setup and then save as draft

    expected result? is it follow state 1 or 2?
*/

/*
    open 2 browser
    ..focus on tokped

    [browser 1]create discount A from 10sept - 10 okt 2022 klik lanjutkan
    [browser 2]create discount B from 10sept - 10 okt 2022 klik lanjutkan
    [browser 1]select product ABC
    [browser 2]select product ABC
    [browser 1& 2]complete all the step

    expected result? whic one failed?
*/

/*
    complete promotion creation until step 2
    klik lanjutkan
    idle in step 3
    close the connection to marketplace
    continue promotion creation in step
    complete the setup

    expected result? this one should be failed, but what is the error return?
*/

/*
    complete step 1 and idle
    close the connection to marketplace
    click lanjutkan(expect to be failed or not?)
    if not failed, when user click add product is it showing the product or not?(expect to be failed or not)
    if not failed, continue the follow until success *

    *take note where is the flow has been stop or blocked
    expected?
 */
