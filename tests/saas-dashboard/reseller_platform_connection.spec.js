const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard, env, homePage, loginPage, mpConnectionPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('No Melaka Market banner when user unverified ( tags: @melaka-market @melaka-mobile-smoke-test-parallel @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * unverified user access marketplace connection page, validate user can not see melaka market banner
     */

    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyMarketplaceConnectedforUnverifiedUser();
    await mpConnectionPage.verifyBannerMelakaMarketIsNotExist();
});

test('Ask admin about Melaka Market ( tags: @melaka-market @melaka-mobile-smoke-test-parallel @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * user validate have no connection to melaka market
     * user request to add melaka market connection
     */
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyBannerMelakaMarketIsExist();
    await mpConnectionPage.askAboutMelakaMarketConnection();
});

test('Go to Melaka Market from marketplace connection page (  tags: @melaka-market @melaka-mobile-smoke-test-parallel @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * user validate click lihat situs melaka market
     * user request to add melaka market connection
     */
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.verifyBannerMelakaMarketIsExist();
    await mpConnectionPage.seeMelakaMarketFromBanner();
});

test('Verify User already connected and go to Melaka Market (  tags: @melaka-market @melaka-mobile-smoke-test-parallel @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * user success connect to melaka market anda validate connected brand
     * user validate click "lihat toko" when already have melaka market connection
     */
    const email = process.env[env+'_SAAS_RESELLER_A_EMAIL'];
    const password = process.env[env+'_SAAS_RESELLER_A_PASSWORD'];
    const brand_name = 'Bohopanna';

    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateMelakaMarketIsConnected(brand_name);
    await mpConnectionPage.seeMelakaMarketWhenConnected();
});

test('Validate request to delete Melaka Market connection (  tags: @melaka-market @melaka-mobile-smoke-test-parallel @melaka-multi-connection-regression-paralel @multi-connection)', async ({page})=>
{
    /**
     * user request to remove melaka market connection and cancel
     * user validate have connection with melaka market
     */
    const email = process.env[env+'_SAAS_RESELLER_A_EMAIL'];
    const password = process.env[env+'_SAAS_RESELLER_A_PASSWORD'];
    const brand_name = 'Bohopanna';

    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.clickKoneksiTokoOnlineMenu();
    await mpConnectionPage.validateMelakaMarketIsConnected(brand_name);
    await mpConnectionPage.clickDeleteMelakaMarketConnection();
    await mpConnectionPage.cancelDeleteMelakaMarketConnection();
    await mpConnectionPage.validateMelakaMarketIsConnected(brand_name);
    await mpConnectionPage.clickDeleteMelakaMarketConnection();
    await mpConnectionPage.askAdminToDeleteMelakaMarketConnection();
});
