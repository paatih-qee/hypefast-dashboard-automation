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

test.skip('Success to Add Tokopedia Connection', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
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

test.skip('Failed to Add Tokopedia Connection with Incorrect Value', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addIncorrectURLTokopediaConnection();
});

test.skip('Cancel to Add Tokopedia Connection', async ({page})=>
{
    let shop_url = 'shopurl';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.cancelAddValidTokopediaConnection(shop_url);
});

test.skip('Recheck Add Tokopedia Connection with Already Used Tokopedia Shop URL', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addAndRecheckAlreadyUsedURLTokopediaConnection();
});

test.skip('Cancel Add Tokopedia Connection with Already Used Tokopedia Shop URL', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addAndCancelAlreadyUsedURLTokopediaConnection();
});

test.skip('Accept to Add Tokopedia Connection', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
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

test.skip('Reject to Add Tokopedia Connection', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // reject email
    // need several process in background
    // validate snackbar negative
    // await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
});

test.skip('Ignore to Add Tokopedia Connection', async ({page})=>
{
    let shop_url = 'shopurl';
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // ignore email
    // need several process in background after 4 days
    // validate snackbar negative
    // await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
});
