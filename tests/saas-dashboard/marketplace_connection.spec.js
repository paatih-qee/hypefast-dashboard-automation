const {test} = require('@playwright/test');
const { PromotionPage } = require('../../pages/saas-dashboard/PromotionPage');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    promotionPage = saasDashboard.getPromotionPage();
    await loginPage.goToLoginPage();
});

test.skip('Access marketplace connection from campaign when user have no marketplace connection', async ({page})=>
{
    const account = {email:'', password:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupAddMarketplaceConnectionAndStayOnPromotionPage()
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupAddMarketplaceConnectionAndAccessMarketplaceConnectionPage();
    await mpConnectionPage.verifyNoMarketplaceConnected();
});

test.skip('Access marketplace connection from campaign when user have 1 marketplace connection', async ({page})=>
{
    const account = {email:'', password:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMyPromotionMenu();
    await promotionPage.clickCreateNewPromotionButton();
    await promotionPage.verifyPopupNoAddMarketplaceConnection();
});

test.skip('Access marketplace connection from campaign when user unverified', async ({page})=>
{
    const unverified_account = {email:'', password:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(unverified_account.email, unverified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectedforUnverifiedUser();
});

test.skip('Add marketplace connection when user have no marketplace connection', async ({page})=>
{
    const account = {email:'', password:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyNoMarketplaceConnected();
    await mpConnectionPage.clickAddNewConnectionFromBody();
    await mpConnectionPage.verifyBothTokopediaAndShopeeOptionEnableToBeAdded();
});

test.skip('Add marketplace connection when user only have shopee connection', async ({page})=>
{
    const account = {email:'', password:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Tokopedia');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyOnlyTokopediaAndShopeeOptionEnableToBeAdded();
});

test.skip('Add marketplace connection when user only have tokopedia connection', async ({page})=>
{
    const account = {email:'', password:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Shopee');
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyOnlyShopeeAndShopeeOptionEnableToBeAdded();
});

test.skip('Add marketplace connection when user have both shopee and tokopedia connection', async ({page})=>
{
    const account = {email:'', password:''};
    const tokopedia = {name:'', shope_name:'', url:''};
    const shopee = {name:'', shope_name:'', url:''};
    // let shop_name = 'shope name';
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyListMarketplaceConnected(tokopedia,shopee);
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.verifyNoMarketplaceOptionEnableToBeAdd();
});
