const {test} = require('@playwright/test')
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saasDashboard, loginPage, homePage, mpConnectionPage

// ini pake tag @e2e-conn
// file addshopee addtiktok,addtokped,delete,expired ini sama tagnya dan bisa palarel

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=> {
    console.log(`Running ${testInfo.title}`);
    console.log(`Running ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    mpConnectionPage = saasDashboard.getMarketplaceConnectionPage();
    await loginPage.goToLoginPage();
});

test('Validate Adding TikTok Shop Connection Until Tiktok Authorize ( tags:@e2e-conn @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection )', async ({page})=> {
    const account = {email: 'no_shop_verified@mail.com', password: 'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop');
    await mpConnectionPage.selectTiktokToConnect();
    await mpConnectionPage.addTiktokConnection('unconnected');
    await mpConnectionPage.validateAddTiktokConnectionUntilTiktokAuthorize()
});

// Skipped, due to login or register to Tiktok Seller on Chrome Incognito for automation, always get captcha,
// So can't continue for case of adding already Tiktok connection to Melaka before
test.skip('Failed Adding Tiktok Connection due to Tiktok already connected ( tags: @melaka-jobs)', async ({page})=> {
    const account = {email: 'no_shop_verified@mail.com', password: 'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addTiktokConnection('connected');
    await mpConnectionPage.verifyFirstDisplayAddConnectionPopup();
});
