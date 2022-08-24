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

test.skip('Voucher - Create voucher toko and save to draft status from basic info page then verify the data ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    await homePage.goToMyPromotionMenu();
    // Click new promotion
    await promotionPage.createNewShopVoucher();
    // Create shop voucher and save to draft from basic info page
    await voucherBasicInfoPage.createShopVoucherAndSavetoDraftStatus();
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Validate blank field error on create voucher form page ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Create voucher toko with empty / blank Toko Online 
    // Create voucher toko with empty / blank Nama Voucher field
    // Verify minimum and maximum length voucher name value
    // Verify minimum and maximum length voucher code value
    // Fill blank Maksimal Pemakaian Voucher field
    // Input Minimum Pembelian field < 1
    // Input Maksimal Pemakaian Voucher field < 1 and > 200000
});


/*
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
*/