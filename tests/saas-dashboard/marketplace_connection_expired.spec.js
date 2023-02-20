const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    promotionPage = saaSDashboard.getPromotionPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    await loginPage.goToLoginPage();
});

test('Reauthorize expired Tiktok connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok =  {name:'TikTok Shop', shop_name:'Hypetest013', connection_state:'expired'};
    const listMenu = ['Beranda', 'Demografis Pembeli', 'Promosi Saya', 'Daftar Produk', 'Pemetaan Produk (Live)', 'Daftar Webinar', 'Ngide Jualan'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.validateExpiredMarketplaceNotificationFromMenu(listMenu, tiktok['name']);
    await homePage.reconnectExpiredMarketplaceFromRandomMenu(listMenu, tiktok['name']);
    await mpConnectionPage.reconnectExpiredConnectionUntilMarketplaceLandingpage(tiktok);
});

test('Tiktok expired email redirect login user to Melaka connection page ( tags:  @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'Hypetest013', url:'', connection_state:'expired'};

    // Action login until success
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.verifySuccessLogin();
    // Verify opened Melaka URL page after clicking email expired notification
    // await mailtrapPage.verifyExpiredEmailConnection('Tiktok',  'login, 'Koneksi TikTok Kedaluwarsa!') https://hypefast-it.atlassian.net/browse/SAAS-3129
    await mailtrapPage.verifyExpiredEmailConnection(tiktok, 'login', '[Melaka] Anda memiliki koneksi toko online yang kadaluarsa');
});

test('Tiktok expired email redirect logout user to Melaka login page ( tags:  @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'Hypetest013', url:'', connection_state:'expired'};

    // Action logout until success
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickLogoutButton();
    await loginPage.verifySucessLogout();
    // Verify opened Melaka URL page after clicking email expired notification
    // await mailtrapPage.verifyExpiredEmailConnection('Tiktok', 'Koneksi TikTok Kedaluwarsa!') https://hypefast-it.atlassian.net/browse/SAAS-3129
    await mailtrapPage.verifyExpiredEmailConnection(tiktok, 'logout', '[Melaka] Anda memiliki koneksi toko online yang kadaluarsa');
});
