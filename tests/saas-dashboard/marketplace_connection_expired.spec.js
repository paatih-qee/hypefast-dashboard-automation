const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    promotionPage = saaSDashboard.getPromotionPage();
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
