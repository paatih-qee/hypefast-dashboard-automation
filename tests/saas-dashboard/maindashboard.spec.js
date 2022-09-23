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
    // Login to Melaka dahboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    // Verify default filter load main dashboard
    await homePage.verifyDefaultFilterMainDashboard();
});

test.skip('Verify load default ikhtisar main dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // Login to Melaka dahboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultIkhtisarMainDashboard();
});

test.skip('Verify load default grafik laporan main dashboard ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // Login to Melaka dahboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultGrafikMainDashboard();
});

test.skip('Verify load default data main dashboard without connect to marketplace ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify load default data main dashboard with connect marketplace no order transaction ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Verify load default data main dashboard with connect marketplace there is transaction order data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Login with unverified account and verify grafik and ikhtisar data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Login using verified account and change email then verify grafik and ikhtisar data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Login using verified account and change email then verify grafik and ikhtisar data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Connect marketplace account "marketplace account  A" then remove account "marketplace account A" and change using account "marketplace account  B" verify the grafik laporan & metrics data ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Login with unverified and click verified account on snackbar beranda. The data should be there again ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard based on Tokopedia online shop ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard based on Shopee online shop ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by voucher product promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by shop voucher promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by discount promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by discount and shop voucher promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by discount and voucher product promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by shop voucher and voucher product promotion type ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by date ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});

test.skip('Filter main dashboard by date ( tags: @melaka-login @melaka-parallel)', async ({page})=>
{
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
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
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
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
    // await loginPage.loginWithCertainAccountToSaaSDashboard(verified_account.email, verified_account.password);
});
