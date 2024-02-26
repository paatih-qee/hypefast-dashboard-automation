const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, editProfilePage, loginPage, homePage, mpConnectionPage, promotionPage, mailtrapPage

// ini pake tag @e2e-conn
// file addshopee addtiktok,addtokped,delete,expired ini sama tagnya dan bisa palarel

test.describe.configure({ mode: 'parallel' });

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

test('Reauthorize expired Tiktok connection ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-serial-onb @multi-connection)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok =  {name:'TikTok Shop', shop_name:'Hypetest013', connection_state:'expired'};
    const listMenu = ['Beranda', 'Demografis Pembeli', 'Promosi Saya', 'Daftar Produk', 'Daftar Webinar', 'Ngide Jualan'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // await homePage.validateExpiredMarketplaceNotificationFromMenu(listMenu, tiktok['name']);
    await homePage.reconnectExpiredMarketplaceFromRandomMenu(listMenu, tiktok['name']);
    await mpConnectionPage.reconnectExpiredConnectionUntilMarketplaceLandingpage(tiktok);
});

// flaky because curently its not send any email expired cnnection in mailtrap
test('[flaky] Tiktok expired email redirect login user to Melaka connection page ( tags: @e2e-conn @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @melaka-smoke-test-connection-paralel @multi-connection )', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'Hypetest013', url:'', connection_state:'expired'};

    // Action login until success
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.verifySuccessLogin();
    // Verify opened Melaka URL page after clicking email expired notification
    await mailtrapPage.verifyExpiredEmailConnection(tiktok,  'login', account.email);
});

test('Tiktok expired email redirect logout user to Melaka login page ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'Hypetest013', url:'', connection_state:'expired'};

    // Verify opened Melaka URL page after clicking email expired notification
    await mailtrapPage.verifyExpiredEmailConnection(tiktok,  'logout', account.email);
});
