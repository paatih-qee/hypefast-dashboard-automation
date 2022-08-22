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
    voucherBasicInfoPage = saasDashboard.getVoucherBasicInfoPage();
});

test.skip('Voucher - Create new voucher toko with discount by persentase and tanpa batas maksimal jumlah diskon ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createVoucherTokoWithDiscountbyPersentaseAndTanpaBatasMaksimalJumlahDiskon();
    // Verify basic info data on preview page
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new voucher toko with discount & by fix amount ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createVoucherTokoWithDiscountbyPersentaseAndTanpaBatasMaksimalJumlahDiskon();
    // Verify basic info data on preview page
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new voucher toko with coins cashback by percentage with maximum discount price ( tags: @melaka-create-voucher-trx )', async ({page})=>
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
    // Input basic info and click lanjutkan button on basic info page
    await voucherBasicInfoPage.createVoucherTokoWithDiscountbyPersentaseAndAturDiskonMaksimumJumlahDiskon();
    // Verify basic info data on preview page
    // Verify data and status on promotion list page
    // Delete voucher on promotion list page
});

test.skip('Voucher - Create new voucher toko with display voucher early ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Input all mandatory basic info and click lanjutkan button
    // Verify basic info data in pratinjau page and click buat promosi button then click kembali ke daftar promosi button
    // Verify voucher already created and check the data
    // Delete voucher
});

test.skip('Voucher - Create new product voucher with same voucher code ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Create new product voucher with same voucher code
});

test.skip('Voucher - Create new product voucher with Pengaturan Tampilan Voucher Umum ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Create new product voucher with Pengaturan Tampilan Voucher "Umum"
});

test.skip('Voucher - Create new product voucher with Pengaturan Tampilan Voucher Privat ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Create new product voucher with Pengaturan Tampilan Voucher "Privat"
});

test.skip('Voucher - Create new product voucher with Pengaturan Tampilan Voucher Channel Spesifik ( tags: @melaka-create-voucher-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Create new product voucher with Pengaturan Tampilan Voucher "Channel Spesifik"
});
