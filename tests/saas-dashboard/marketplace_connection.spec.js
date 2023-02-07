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

test('(X - Tooltip) Access marketplace connection from campaign when user unverified ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial)', async ({page})=>
{
    const unverified_account = {email:'unverified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectedforUnverifiedUser();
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

test('Add marketplace connection when user have no marketplace connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyNoMarketplaceConnected();
    await mpConnectionPage.clickAddNewConnectionFromBody();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'Shopee');
    // await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'Shopee', 'TikTok Shop'); Commented until TikTok Shop is released on staging
});

test('Access marketplace connection from campaign when user have 1 marketplace connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupNoAddMarketplaceConnection();
});

test('Add marketplace connection when user only have Tokopedia connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'saprul@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    // await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop'); commented until TikTok Shop is released on staging
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Shopee');
    // await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Shopee', 'TikTok Shop'); Commented until TikTok Shop is released on staging
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Tokopedia');
});

test('Add marketplace connection when user only have Shopee connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    // await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'TikTok Shop'); commented until TikTok Shop is released on staging
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia');
    // await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'TikTok Shop'); Commented until TikTok Shop is released on staging
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Shopee');
    // await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Shopee', 'TikTok Shop'); Commented until TikTok Shop is released on staging
});

// Skipped until TikTok Shop is released on staging
test.skip('Add marketplace connection when user only have TikTok Shop connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectOrNot('connected', 'TikTok Shop');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia', 'Shopee');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('TikTok Shop');
});

test('Add marketplace connection when user have both Tokopedia and Shopee connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'Shopee', shop_name:'Adii Shoptest', url:'/shop/859209688'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(tokopedia, shopee);
    await mpConnectionPage.clickAddNewConnection();
    // await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('TikTok Shop'); Commented until TikTok Shop is released on staging
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Tokopedia', 'Shopee');
});

// Skipped until TikTok Shop is released on staging
test.skip('Add marketplace connection when user have both Tokopedia and TikTok Shop connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    // const tiktok; to be added later

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(tokopedia, tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Shopee');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Tokopedia', 'TikTok Shop');
});

// Skipped until TikTok Shop is released on staging
test.skip('Add marketplace connection when user have both Shopee and TikTok Shop connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const shopee = {name:'Shopee', shop_name:'Adii Shoptest', url:'/shop/859209688'};
    // const tiktok; to be added later

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(shopee, tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionEnableToBeAdded('Tokopedia');
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Shopee', 'TikTok Shop');
});

test('Add marketplace connection when user have both Tokopedia, Shopee and TikTok Shop connection ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const tokopedia = {name:'Tokopedia', shop_name:'SellerAPI-SaaS Staging', url:'/sellerapi-saasstaging'};
    const shopee = {name:'Shopee', shop_name:'Adii Shoptest', url:'/shop/859209688'};
    const tiktok = {name:'TikTok Shop', shop_name:'Hypetest171', url:''};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(tokopedia, shopee, tiktok);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyMarketplaceConnectionDisableToBeAdded('Tokopedia','Shopee','TikTok Shop');
});

test.skip('Reauthorize expired Tiktok connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'', url:'', connection_state:'expired'};
    const listMenu = ['Beranda', 'Demografis Pembeli', 'Promosi Saya', 'Daftar Produk', 'Pemetaan Produk (Live)'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.validateExpiredMarketplaceNotificationFromMenu(listMenu, tiktok['name']);
    await homePage.reconnectExpiredMarketplaceFromRandomMenu(listMenu, tiktok['name']);
    await mpConnnectionPage.verifyListMarketplaceConnected(tiktok['name'], tiktok['shop_name'], tiktok['url'], tiktok['connection_state']);
    await homePage.validateExpiredMarketplaceNotificationFromMenu('Daftar Webinar');
});

test.skip('Tiktok expired email redirect logged-in user to Melaka connection page or non-login user to Melaka login page ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const tiktok = {name:'TikTok Shop', shop_name:'', url:'', connection_state:'expired'};

    // SAAS-2471 Login user click Tiktok's email expired connection notif
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.HomePageCheck();
    await mailtrapPage.verifyExpiredConnection('Tiktok', 'Koneksi TikTok Kedaluwarsa!')
    await mpConnectionPage.verifyListMarketplaceConnected(tiktok['name'], tiktok['shop_name'], tiktok['url'], tiktok['connection_state']);

    // SAAS-2472 Non login user click Tiktok's email expired connection notif
    await homePage.clickKeluarMenu();
    await loginPage.verifySucessLogout();
    await mailtrapPage.verifyExpiredConnection('Tiktok', 'Koneksi TikTok Kedaluwarsa!')
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.HomePageCheck();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(tiktok['name'], tiktok['shop_name'], tiktok['url'], tiktok['connection_state']);
});
