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

test.skip('Voucher - Verify minimum and maximum length voucher name value ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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
});

test.skip('Voucher - Verify minimum and maximum length voucher code value ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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
    // Verify minimum and maximum length voucher code value
});

test.skip('Voucher - Verify default value Waktu Mulai, Waktu Berakhir & Tampilkan Voucher Lebih Awal ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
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
    // Verify minimum and maximum length voucher code value
});

test.skip('Voucher - Select start date is greater than end date ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Select start date is greater than end date
});

test.skip('Voucher - Select start date is less than current time ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Select start date is less than current time
});

test.skip('Voucher - Validate duration period more than 90 days ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Validate duration period more than 90 days
});

test.skip('Voucher - Set display voucher early date more than start date or end date ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Set display voucher early date more than start date or end date
});

test.skip('Voucher - Input discount percentage value with alfabet and special characters ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Input discount percentage value with alfabet and special characters
});

test.skip('Voucher - Set discount by percentage and input maximum and minimum length number ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Set discount by percentage and input maximum and minimum length number
});

test.skip('Voucher - Set discount by percentage and input maximum discount price amount with alphabet and special characters ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Set discount by percentage and input maximum discount price amount with alphabet and special characters
});

test.skip('Voucher - Input minimum Pembelian (Jumlah Pasti) <= Jumlah Pasti ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Input minimum Pembelian (Jumlah Pasti) <= Jumlah Pasti
});

test.skip('Voucher - Set tampilkan Voucher Lebih Awal date in product voucher and make sure default display setting radio button active is Display on all pages ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Set tampilkan Voucher Lebih Awal date in product voucher and make sure default display setting radio button active is Display on all pages
});

test.skip('Voucher - Set discount by persentase and input Maksimum Jumlah Diskon amount < 1 ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Set discount by persentase and input Maksimum Jumlah Diskon amount < 1
});

test.skip('Voucher - Set discount by persentase and input Minimum Pembelian > Maksimum Diskon ( tags: @melaka-create-voucher-non-trx )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Select my promotion menu
    // Click buat promosi baru and select shop voucher and click pilih dan lanjutkan button
    // Set discount by persentase and input Maksimum Jumlah Diskon amount < 1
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
