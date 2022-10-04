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

test.skip('Success to Add Shopee Connection', async ({page})=>
{   
    
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Shopee');
    await mpConnectionPage.clickBuatPromosiSaya();
    await mpConnectionPage.addShopeeConnection();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeSuccess();
});

test.skip('Failed add Shopee Connection because already used in another Connection', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Shopee');
    await mpConnectionPage.clickBuatPromosiSaya();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeFailedAlreadyUsed();
});

test.skip('Failed add Shopee Connection failed login', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Shopee');
    await mpConnectionPage.clickBuatPromosiSaya();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeFailed();
});

test.skip('Add shopee - validate pop up add shopee', async ({page})=>
{
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceNotConnected('Shopee');
    await mpConnectionPage.clickBuatPromosiSaya();
    await mpConnectionPage.cancelAddShopeeConnection();
});

