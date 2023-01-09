const {test} = require('@playwright/test')
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
test.beforeEach(async({page}, testInfo)=> {
    console.log(`Running ${testInfo.title}`);
    console.log(`Running ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    mpConnect = saasDashboard.getMarketplaceConnectionPage();
    await loginPage.goToLoginPage();
});

test('Success Adding Tiktok Connection ( tags: @melaka-jobs)', async ({page})=> {
    const account = {email: 'no_shop_verified@mail.com', password: 'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnect.verifyMarketplaceNotConnected('TikTok Shop');
    await mpConnect.clickAddNewConnection();
    await mpConnectionPage.addTiktokConnection();

    //authorized to TikTok Shop marketplace
    await mpConnect.verifyAddTiktokSuccess();
});
