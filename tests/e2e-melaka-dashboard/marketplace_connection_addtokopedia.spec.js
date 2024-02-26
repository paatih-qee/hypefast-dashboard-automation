const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, loginPage, homePage, mpConnectionPage

// ini pake tag @e2e-conn
// file addshopee addtiktok,addtokped,delete,expired ini sama tagnya dan bisa palarel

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

test.skip('(-) Success to Add Tokopedia Connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    let shop_url = 'hype13';

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // accept email
    // need several process in background
    // validate snackbar
});

test('Failed to Add Tokopedia Connection with Incorrect Value ( tags:@e2e-conn @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.selectTokopediaToConnect();
    await mpConnectionPage.addIncorrectURLTokopediaConnection();
});

test('Cancel to Add Tokopedia Connection ( tags:@e2e-conn @melaka-mp-connection @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    const shop_url = 'sellerapi-saasstaging'
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.selectTokopediaToConnect();
    await mpConnectionPage.cancelAddValidTokopediaConnection(shop_url);
});

//defect removed from smoke test
test('[Defect SAAS-8180] Recheck Add Tokopedia Connection with Already Used Tokopedia Shop URL ( tags: @melaka-mp-connection @melaka-serial @melaka-regression-serial)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    const shop_url = 'sellerapi-saasstaging'
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addAndRecheckAlreadyUsedURLTokopediaConnection(shop_url);
});

test('[Defect SAAS-11867] Cancel Add Tokopedia Connection with Already Used Tokopedia Shop URL ( tags: @melaka-mp-connection @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};
    const shop_url = 'sellerapi-saasstaging'
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addAndCancelAlreadyUsedURLTokopediaConnection(shop_url);
});

test.skip('(X) Accept to Add Tokopedia Connection ( tags: @melaka-jobs )', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // accept email
    // need several process in background
    // validate snackbar
});

test.skip('(X) Reject to Add Tokopedia Connection ( tags: @melaka-jobs )', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // reject email
    // need several process in background
    // validate snackbar negative
    // await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
});

test.skip('(X) Ignore to Add Tokopedia Connection ( tags: @melaka-jobs )', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // ignore email
    // need several process in background after 4 days
    // validate snackbar negative
    // await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Tokopedia');
});
