const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

test.skip('Discount - Create shopee discount and click lanjutkan and save as draft from add product page without add product( tags: @melaka-create-discount-nontrx )', async ({page})=>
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

test.skip('Discount - User verify discount create step 1 pages ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Verify Online shop selection 
    // Verify discount production name
    // Verify discount period
    
});

test.skip('Discount - complete input basic info page then verify name progress info( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // access to login page from landing page
    // login using verified email
    // access to my promotion menu
    // Access to Create discount page
    // Complete input for creation step 1 and sava as draft
    // Search for created discount draft
    // Verify discount draft
    
});
