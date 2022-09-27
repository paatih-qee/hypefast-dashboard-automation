const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    // mainDashboardPage = saaSDashboard.getMainDashboardPage();
    await loginPage.goToLoginPage();
});

test.skip('Verify load default filter main dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify default filter load main dashboard
    await homePage.verifyDefaultFilterMainDashboard();
});

test.skip('Verify load default ikhtisar main dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultIkhtisarMainDashboard();
});

test.skip('Verify load default grafik laporan main dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultGrafikMainDashboard();
});

test.skip('Verify load default data main dashboard without connect to marketplace ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'', password:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
});

test.skip('Verify load default data main dashboard with connect marketplace no order transaction ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'', password:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceNoOrderDataTrx();
});

test.skip('Verify load default data main dashboard with connect marketplace there is transaction order data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'', password:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceThereIsOrderData();
});

test.skip('Login with unverified account and verify grafik and ikhtisar data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'', password:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceThereIsOrderData();
});

test.skip('Login using verified account and change email then verify grafik and ikhtisar data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'', password:''};
    const new_account = {email:'', password:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceThereIsOrderData();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update new email
    await editProfileChangeEmailPage.successUpdateEmail(new_account);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(new_account);
    // Go to home menu or main dashboard menu
    await homePage.goToHomepage();
    // Verify snackbar displayed on header beranda/home page
    await homePage.verifySnackbarEmailVerificationIsDisplayed();
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
});

test.skip('Connect marketplace account "marketplace account  A" then remove account "marketplace account A" and change using account "marketplace account  B" verify the grafik laporan & metrics data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Login with unverified and click verified account on snackbar beranda. The data should be there again ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'', password:''};
    const new_account = {email:'', password:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update new email
    await editProfileChangeEmailPage.successUpdateEmail(new_account);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(new_account);
    // Go to home menu or main dashboard menu
    await homePage.goToHomepage();
    // Verify snackbar displayed on header beranda/home page
    await homePage.verifySnackbarEmailVerificationIsDisplayed();
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_account);
    // Change unverified to verified account
    await editProfilePage.clickSendLinkVerificationNotificationBar();
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_account.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceThereIsOrderData();
});

test.skip('Filter main dashboard based on Tokopedia online shop ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on tokopedia online shop
    await homePage.filterBasedOnOnlineShop('Tokopedia');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on online shop
    await homePage.verifyFilterBasedOnOnlineShop('1 item terpilih');
});

test.skip('Filter main dashboard based on Shopee online shop ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Shopee');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on online shop
    await homePage.verifyFilterBasedOnOnlineShop('1 item terpilih');
});

test.skip('Filter main dashboard by voucher product promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on product voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('1 item terpilih');
});

test.skip('Filter main dashboard by shop voucher promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shop voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('1 item terpilih');
});

test.skip('Filter main dashboard by discount promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on discount promotion type
    await homePage.filterBasedOnPromotionType('Diskon');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('1 item terpilih');
});

test.skip('Filter main dashboard by discount and shop voucher promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on discount and discount promotion type
    await homePage.filterBasedOnPromotionType('Diskon');
    await homePage.filterBasedOnPromotionType('Voucher Toko');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('2 item terpilih');
});

test.skip('Filter main dashboard by discount and voucher product promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on discount and product promotion type
    await homePage.filterBasedOnPromotionType('Diskon');
    await homePage.filterBasedOnPromotionType('Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('2 item terpilih');
});

test.skip('Filter main dashboard by shop voucher and voucher product promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shop voucher and product voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko');
    await homePage.filterBasedOnPromotionType('Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('2 item terpilih');
});

test.skip('Filter main dashboard by date ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on period date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate();
    
});

test.skip('Failed to filter by date before picking start time ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Failed to filter by date more than 90 days ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Reset filter ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Shopee');
    // Filter based on shop voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Reset filter
    await homePage.resetFilter();
    await homePage.verifyAfterResetFilter();
});

test.skip('Delete marketplace connection and verify the data on grafik & ikhtisar ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify default ikhtisar metrik main dashboard total ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify value of metrics without connect to marketplace ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify value of metrics without connect to marketplace ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify value of metrics without connect to marketplace ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify value of metrics with connect marketplace that has no order transaction data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify value of metrics with connect marketplace that has transaction order data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify default ikhtisar metrik main dashboard total ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify tooltip decsription all metrics ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify delete button not showing when default metric total is 2 ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify total maximum metrik is 6 ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify delete button appeared when total metrik > 2 ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Add ikhtisar metrics  ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Delete ikhtisar metrics ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Edit ikhtisar metrics ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify learn promotion hyperlink ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // Takeout from sprint 5
});
