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
});

test.skip('Discount - User verify discount create step 1 pages ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // Login to main dashboard
    // Access to Promotion page
    // Access to Create discount page
    // Verify Online shop selection 
    // Verify discount production name
    // Verify discount period
    
});

test.skip('Discount - User verify save as draft discount step 1 ( tags: @melaka-create-discount-nontrx )', async ({page})=>
{
    // Login to main dashboard
    // Access to Promotion page
    // Access to Create discount page
    // Complete input for creation step 1 and sava as draft
    // Search for created discount draft
    // Verify discount draft
    
});
