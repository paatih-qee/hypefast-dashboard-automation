const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard, env, landingPage, homePage, loginPage, topPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    topPage = saaSDashboard.getTermsOfPaymentPage();
    env = process.env.ENV;
});

test('Validate list catalog order using Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateListSettlementTermsOfPayment();
});

test('Validate filter list catalog order using Terms of Payment (ToP) by "Semua" ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.filterByAll();
});

test('Validate filter list catalog order using Terms of Payment (ToP) by "Belum Lunas" ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateFilterByUnpaid();
});

test('Validate click order number on list catalog order using Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateTermsOfPaymentPageTitle();
    await topPage.clickOrderNumberOnListOfSettlement();
});

test('Validate click phone number on list catalog order using Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateTermsOfPaymentPageTitle();
    await topPage.clickPhoneNumberOnListOfSettlement();
});

test('Validate empty list Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateTermsOfPaymentEmptyPage();
});

test('Validate confirm to set paid order with Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    // one time only
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    const settlement = {buyer_name:'Catalog Buyer Auto',order_number:'1603023',total_bill:'Rp5.000'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    // await topPage.validateFilterByUnpaid();
    // await topPage.findOrderNumberInAllPages(settlement.order_number);
    //await topPage.clickPaidSettlement(settlement.order_number);
    //await topPage.confirmToPaidSettlement(settlement);
    await topPage.filterByAllAndReload();
    await topPage.validateSettlementIsPaid(settlement.order_number);
});

test('Validate cancel to set paid order with Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    const settlement = {buyer_name:'Catalog Buyer Auto', order_number:'1603485', total_bill:'Rp5.000'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateFilterByUnpaid();
    await topPage.findOrderNumberInAllPages(settlement.order_number);
    await topPage.clickPaidSettlement(settlement.order_number);
    await topPage.cancelToPaidSettlement(settlement);
    await topPage.validateSettlementIsUnpaid(settlement.order_number);
});
