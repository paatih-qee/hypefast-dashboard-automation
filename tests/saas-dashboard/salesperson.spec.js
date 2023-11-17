const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let saaSDashboard, env, landingPage, homePage, loginPage, salespersonPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    salespersonPage = saaSDashboard.getSalespersonPage();
    env = process.env.ENV;
});

test('Validate unverified user access salesperson menu ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson)', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToSalespersonMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToListReportMenu();
    await homePage.seeUnverifiedPopupNotification();
});

test('Validate salesperson list with performance data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const salesperson = []

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateListSalespersonPerformanceData(salesperson);
});

test('Validate when list salesperson still is empty ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateSalespersonEmptyPage();
    await salespersonPage.clickAddSalespersonButton();
});

test('Validate salesperson list with empty performance data ( tags: )', async ({page})=>
{
    const account = {email:'', password:''};
    const salesperson = []

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateSalespersonWithEmptyPerformanceData(salesperson);
});

test('Validate add salesperson with valid data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};
    const salesperson = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddSalespersonWithValidData(salesperson);
});

test('Validate add salesperson with invalid data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddSalespersonWithInvalidData();
});

test('Validate add salesperson with existing data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddSalespersonWithExistingData();
});

test('Validate edit salesperson with valid data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};
    const salesperson = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateEditSalespersonWithValidData(salesperson);
});

test('Validate edit salesperson with invalid data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateEditSalespersonWithInvalidData();
});

test('Validate edit salesperson with existing data ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateEditSalespersonWithExistingData();
});

test('Validate activate and deactivate salesperson ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.deactivateSalesperson();
    await salespersonPage.activateSalesperson();
});

test('Validate click salesperson phone number on the list ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickPhoneNumberLink();

});

test('Validate export salesperson performace report ( tags: @melaka-salesperson )', async ({page})=>
{
    const account = {email:'', password:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.exportSalespersonPerformanceReport();
});