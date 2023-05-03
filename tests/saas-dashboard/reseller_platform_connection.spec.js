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
    await loginPage.goToLoginPage();
});

test('No Melaka Market banner when user unverified ( tags: @melaka-market )', async ({page})=>
{
    const unverified_account = {email:'unverified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectedforUnverifiedUser();
    await mpConnectionPage.verifyBannerMelakaMarketIsNotExist();
});

test('Ask admin about Melaka Market (  tags: @melaka-market )', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyBannerMelakaMarketIsExist();
    await mpConnectionPage.askAboutMelakaMarketConnection();
});

test('Go to Melaka Market from marketplace connection page (  tags: @melaka-market )', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyBannerMelakaMarketIsExist();
    await mpConnectionPage.seeMelakaMarketFromBanner();
});

test('Verify User already connected and go to Melaka Market (  tags: @melaka-market )', async ({page})=>
{
    const account = {email:'melaka_market@mail.com', password:'Testingdev123!'};
    const brand_name = '';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateMelakaMarketIsConnected(brand_name);
    await mpConnectionPage.seeMelakaMarketWhenConnected();
});

test('Validate request to delete Melaka Market connection (  tags: @melaka-market )', async ({page})=>
{
    const account = {email:'melaka_market@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMelakaMarketIsConnected();
    await mpConnectionPage.clickDeleteMelakaMarketConnection();
    await mpConnectionPage.cancelDeleteMelakaMarketConnection();
    await mpConnectionPage.verifyMelakaMarketIsConnected();
    await mpConnectionPage.clickDeleteMelakaMarketConnection();
    await mpConnectionPage.askAdminToDeleteMelakaMarketConnection();
});
