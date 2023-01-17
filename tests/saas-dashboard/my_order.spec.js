const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test.skip('User open the order list page without marketplace connection and verify info there is no data in the order list ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    // SAAS-1537
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.verifyNoMarketplaceConnected();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate no marketplace connected popup in the order page
    await myOrderPage.verifyNoMPConnected();
    // Validate redirected to mp connection page after click goto 
    await mpConnectionPage.verifyMarketplaceConnectionPage();
});

test.skip('User open the order list page after marketplace connected and there is no data in the order list then verify empty state info ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    // SAAS-1720
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate there is no order in the list
    await myOrderPage.verifyNoOrderInTheList();
});

test.skip('User open the order list page after marketplace connected and there are data then verify default sort order list ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1519 (Manual Testing)
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Connect to the Shopee Marketplace
    await mpConnectionPage.clickAddNewConnection();
    await mpConnectionPage.addShopeeConnection();
    // authorized to shopee marketplace
    // await mpConnectionPage.verifyAddShopeeSuccess();
    // Connect to the Tokopedia Marketplace
    // await mpConnectionPage.clickAddNewConnection();
    // await mpConnectionPage.addValidTokopediaConnection(shop_url);
    // await mpConnectionPage.validateTokopediaRequestConfirmationPopup();
    // need several process in background
    // await mpConnectionPage.verifyTokopediaStatusInProcess(shop_name,shop_url);
    // need several process in background
    // accept email
    // need several process in background
    // validate snackbar
    // Go to my order page
    // await homePage.goToMyOrderMenu();
    // Auto Sync the order for the last 60 days based on creation date
    // The tab SEMUA is selected by default
    // Melaka will sort automatically order list from the most required to action order, called Recommended Sorting
});

test.skip('User open melaka dashboard and cannot access the order data ( tags: @melaka-my-order )', async ({page})=>
{
    const unverified_account_data = {name:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME'], phone:'+6281281337728', email:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL']};

    // SAAS-2010
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(unverified_account_data);
    // Go to my order page
    await homePage.validateOrderMenuIsInvisible();
    // Validate there is no order in the list
    // await myOrderPage.verifyNoOrderInTheList();
});

test.skip('Unverified user hit direct order url ( tags: @melaka-my-order )', async ({page})=>
{
    const unverified_account_data = {name:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME'], phone:'+6281281337728', email:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL']};

    // SAAS-2010
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(unverified_account_data);
    // Unverified user hit direct order url
    await myOrderPage.hitDirectMyOrderUrl();
});
