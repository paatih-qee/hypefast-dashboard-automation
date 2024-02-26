const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saaSDashboard, loginPage, homePage, mpConnectionPage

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
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    await loginPage.goToLoginPage();
});

test.skip('(-) Success to Add Shopee Connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addShopeeConnection();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeSuccess();
});

test.skip('(-) Failed add Shopee Connection because already used in another Connection ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.clickAddNewConnection();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeFailedAlreadyUsed();
});

test.skip('(-) Failed add Shopee Connection failed login ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.clickAddNewConnection();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeFailed();
});

test('Add shopee - validate pop up add shopee ( tags:@e2e-conn @melaka-multi-connection-regression-paralel @melaka-smoke-test-connection-paralel @multi-connection )', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.selectShopeeToConnect();
    await mpConnectionPage.cancelAddShopeeConnection();
    await homePage.clickKeluarMenu()
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectOrNot('unconnected', 'Shopee');
    await mpConnectionPage.selectShopeeToConnect();
    await mpConnectionPage.cancelAddShopeeConnectionCloseIcon();
});
