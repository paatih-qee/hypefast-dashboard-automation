const {test, expect} = require('@playwright/test');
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

test('Access marketplace connection from campaign when user have no marketplace connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupAddMarketplaceConnectionAndStayOnPromotionPage();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage();
    await mpConnectionPage.verifyNoMarketplaceConnected();
});

test('Access marketplace connection from campaign when user have 1 marketplace connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupNoAddMarketplaceConnection();
});

test('(X - Tooltip) Access marketplace connection from campaign when user unverified ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial)', async ({page})=>
{
    const unverified_account = {email:'unverified@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectedforUnverifiedUser();
});

test('Add marketplace connection when user have no marketplace connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyNoMarketplaceConnected();
    await mpConnectionPage.clickAddNewConnectionFromBody();
    await mpConnectionPage.verifyBothTokopediaAndShopeeOptionEnableToBeAdded();
});

test('Add marketplace connection when user only have shopee connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyOnlyTokopediaOptionEnableToBeAdd();
    // await mpConnectionPage.verifyOnlyTiktokOptionEnableToBeAdd(); commented until tiktok released
});

test.skip('Add marketplace connection when user only have tokopedia connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'saprul@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyOnlyShopeeOptionEnableToBeAdd();
    // await mpConnectionPage.verifyOnlyTiktokOptionEnableToBeAdd(); commented until tiktok released
});

test.skip('Add marketplace connection when user only have tiktok connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyOnlyTokopediaOptionEnableToBeAdd();
    await mpConnectionPage.verifyOnlyShopeeOptionEnableToBeAdd();
});

test('Add marketplace connection when user have both shopee and tokopedia connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'shopee', shop_name:'Adii Shoptest', url:'/shop/859209688'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(shopee,tokopedia);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyNoMarketplaceOptionEnableToBeAdd();
});

test.skip('Add marketplace connection when user have both shopee, tokopedia and tiktok connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'shopee', shop_name:'Adii Shoptest', url:'/shop/859209688'};
    // const tiktok; to be added later

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(shopee,tokopedia,tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyNoMarketplaceOptionEnableToBeAdd();
});
