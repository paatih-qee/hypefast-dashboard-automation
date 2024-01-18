const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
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

test('Validate unverified user access salesperson menu ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/unverified user access salesperson menu.txt
    */

    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToSalespersonMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToListReportMenu();
    await homePage.seeUnverifiedPopupNotification();
});

test('Validate salesperson list with performance data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/list-salesperson/validate list of salespersons with their total performance.txt
    */

    const account = {email:process.env[env+'_SALESPERFORM_USERNAME'], password:process.env[env+'_SALESPERFORM_PASSWORD']}
    const sales1 = {name:'Bambang',phone:'081235986567',total_order:'0',total_sales:'Rp0',status:'Aktif'}
    const sales2 = {name:'Budi',phone:'081235985765',total_order:'0',total_sales:'Rp0',status:'Aktif'}
    const sales3 = {name:'Firman',phone:'081235987657',total_order:'0',total_sales:'Rp0',status:'Aktif'}
    const salesperson = [sales1,sales2,sales3]

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateListSalespersonPerformanceData(salesperson);
});

test('Validate when list salesperson still is empty ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/list-salesperson/validate empty list of salespersons.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_4_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_4_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateSalespersonEmptyPage();
    await salespersonPage.clickAddSalespersonButton();
});

test('Validate salesperson list with empty performance data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/list-salesperson/validate empty list of salespersons.txt
    */

    const account = {email:process.env[env+'_NO_SALESPERFORM_USERNAME'], password:process.env[env+'_NO_SALESPERFORM_PASSWORD']}
    const sales1 = {name:'Ilham',phone:'088871717979',total_order:'0',total_sales:'Rp0',status:'Aktif'}
    const sales2 = {name:'Aliyudin',phone:'088871717878',total_order:'0',total_sales:'Rp0',status:'Aktif'}
    const sales3 = {name:'Rezaldy',phone:'088871717575',total_order:'0',total_sales:'Rp0',status:'Non Aktif'}
    const salesperson = [sales1,sales2,sales3]

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateListSalespersonPerformanceData(salesperson);
});

test('Validate add salesperson with invalid data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with invalid name.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with invalid phone number.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data without name.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data without phone number.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddOrEditSalespersonWithInvalidData();
});

test('[DEFECT] Validate add salesperson with existing data ( tags: @melaka-salesperson @nightly-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing name and phone number.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing name.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing phone number.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const salesperson = {name: 'Maman Resing', phone:'088899998888'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddSalespersonWithValidData(salesperson);
    await salespersonPage.validateInputSalespersonDataIsExist();
});

test('[ADJUSCTED FROM DEFECT] Validate add salesperson with existing data ( tags: @melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing name and phone number.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing name.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing phone number.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const salesperson = {name: 'Maman Resing', phone:'88899998888'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddSalespersonWithValidData(salesperson);
    await salespersonPage.validateInputSalespersonDataIsExist();
});

test('Validate edit salesperson with valid data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with valid data.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(3);
    const updated_salesperson = {name: await randomizer.RandomName(), phone:phoneNumber}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateEditSalespersonWithValidData(updated_salesperson);
    await salespersonPage.validateEditSalespersonSuccess(updated_salesperson)
});

test('Validate edit salesperson with invalid data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with invalid phone number.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with invalid name.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data without phone number.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data without name.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateAddOrEditSalespersonWithInvalidData();
});

test('Validate edit salesperson with existing data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with existing name and phone number.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with existing name.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with existing phone number.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const salesperson = {name: 'Maman Resing', phone:'088899998888'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateEditSalespersonWithValidData(salesperson);
    await salespersonPage.validateEditedSalespersonDataIsExist();
});

test('Validate activate and deactivate salesperson ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/activate-salesperson/validate activate salesperson.txt
        - melaka/salesperson/activate-salesperson/validate deactivate salesperson.txt
    */

    const account = {email:process.env[env+'_NO_SALESPERFORM_USERNAME'], password:process.env[env+'_NO_SALESPERFORM_PASSWORD']}
    const salesperson = {name:'Dani',phone:'088871717272',total_order:'0',total_sales:'Rp0',status:'Aktif'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.deactivateSalesperson();
    await salespersonPage.validateDeactivationSuccess(salesperson);
    await salespersonPage.activateSalesperson();
    await salespersonPage.validateActivationSuccess(salesperson);
});

test('Validate click salesperson phone number on the list ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/list-salesperson/validate click salesperson phone number on salesperson list.txt
    */

    const account = {email:process.env[env+'_SALESPERFORM_USERNAME'], password:process.env[env+'_SALESPERFORM_PASSWORD']}
    const sales = {name:'Bambang',phone:'081235986567',total_order:'0',total_sales:'Rp0',status:'Aktif'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickPhoneNumberLink(sales.phone);

});

test('Validate export salesperson performace report ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/export-sales-performance/validate file performance report content.txt
        - melaka/salesperson/export-sales-performance/validate success to export salesperson performance report.txt
    */

    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.exportSalespersonPerformanceReport();
});

test('Validate cancel export salesperson performace report ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/export-sales-performance/validate cancel to export salesperson performance report.txt
    */

    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.cancelToExportSalespersonPerformanceReport();
});

test('Validate add salesperson with valid data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with valid data.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(3);
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.validateAddSalespersonWithValidData(salesperson);
    await salespersonPage.validateAddSalespersonSuccess(salesperson);
    // affected changes
    await salespersonPage.activateSalesperson();
    salesperson.phone = '0'+ salesperson.phone
    await salespersonPage.validateActivationSuccess(salesperson);
});

test('[DEFECT SAAS-13008] Validate export salesperson performance report (tags: @melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/export-sales-performance/validate button to export salesperson is disabled when salesperson still has empty performace data.txt
    */

    const account = {email:process.env[env+'_NO_SALESPERFORM_USERNAME'], password:process.env[env+'_NO_SALESPERFORM_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateExportReportButtonDisabled();
});