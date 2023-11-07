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
    const account = {email:'', password:''};
    const settlement = []

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateListSettlementTermsOfPayment(settlement);
});

test('Validate filter list catalog order using Terms of Payment (ToP) by "Semua" ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateFilterByAll();
});

test('Validate filter list catalog order using Terms of Payment (ToP) by "Belum Lunas" ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateFilterByUnpaid();
});

test('Validate click order number on list catalog order using Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateTermsOfPaymentPageTitle();
    await topPage.clickOrderNumberOnListOfSettlement();
});

test('Validate click phone number on list catalog order using Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateTermsOfPaymentPageTitle();
    await topPage.clickPhoneNumberOnListOfSettlement();
});

test('Validate empty list Terms of Payment (ToP) ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.validateTermsOfPaymentEmptyPage();
});

test('Validate confirm to set paid order with Terms of Payment (ToP)  ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};
    const settlement = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.clickPaidSettlement(settlement);
    await topPage.confirmToPaidSettlement(settlement);
    await topPage.validateSettlementIsPaid(settlement);
});

test('Validate cancel to set paid order with Terms of Payment (ToP)  ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};
    const settlement = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.clickPaidSettlement(settlement);
    await topPage.cancelToPaidSettlement();
    await topPage.validateSettlementIsUnpaid();
});

test('Validate click number of order on confirmation popup ( tags: @melaka-top-payment )', async ({page})=>
{
    const account = {email:'', password:''};
    const settlement = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToTermOfPaymentMenu();
    await topPage.clickPaidSettlement(settlement);
    await topPage.clickOrderNumberOnConfirmationPopup()
});