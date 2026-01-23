const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const { HomePage } = require('../../pages/saas-dashboard/HomePage');
let saaSDashboard, env, landingPage, homePage, loginPage, salespersonPage, accountActivationPage, editProfileChangeEmailPage, editProfilePage, buatAkunTambahanPage, registerPage, editAkunTambahan, mailTrap, setupPassword

//paralel
//staging only
//testnya bayu bisa palarel
//dekstop only
//flakyless
//@e2e-create-sels-person-dekstop-staging-paralel

test.describe.configure({ mode: 'parallel' });

test.use({
    permissions: ['clipboard-read', 'clipboard-write']
});

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    registerPage = saaSDashboard.getRegisterPage()
    salespersonPage = saaSDashboard.getSalespersonPage();
    buatAkunTambahanPage = saaSDashboard.getBuatAkunTambahanPage();
    editAkunTambahan = saaSDashboard.getEditAkunTambahanPage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    mailTrap = saaSDashboard.getMailtrapPage();
    setupPassword = saaSDashboard.getSubAccountSetupPasswordPage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    env = process.env.ENV;
});

test('[This test no longer valid due to this epic PORT-177] Validate unverified user access salesperson menu ( tags: )', async ({page})=>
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

test('Validate add salesperson with existing data ( tags: @melaka-salesperson @nightly-melaka-salesperson @smoke-melaka-salesperson )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing name and phone number.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing name.txt
        - melaka/salesperson/add-salesperson/validate add a new salesperson data with existing phone number.txt
    */

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const salesperson = {name: 'Maman Resing', phone:'088899998888', email: await randomizer.RandomEmail()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.validateInputSalespersonDataIsExist();
});

test('[This test no longer valid due to this epic SANS-289] Validate edit salesperson with valid data ( tags: )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with valid data.txt
    */ //reason skip -> clickEditSalespersonButton not exist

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

test('[This test no longer valid due to this epic SANS-289] Validate edit salesperson with invalid data ( tags: )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with invalid phone number.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with invalid name.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data without phone number.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data without name.txt
    */ //reason skip -> clickEditSalespersonButton not exist

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateAddOrEditSalespersonWithInvalidData();
});

test('[This test no longer valid due to this epic SANS-289] Validate edit salesperson with existing data ( tags: )', async ({page})=>
{
    /* Test Cases Link :
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with existing name and phone number.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with existing name.txt
        - melaka/salesperson/edit-salesperson/validate edit a new salesperson data with existing phone number.txt
    */ //reason skip -> clickEditSalespersonButton not exist

    const account = {email:process.env[env+'_DUMMY_BALANCE_1_USERNAME'], password:process.env[env+'_DUMMY_BALANCE_1_PASSWORD']}
    const salesperson = {name: 'Maman Resing', phone:'088899998888'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickEditSalespersonButton();
    await salespersonPage.validateEditSalespersonWithValidData(salesperson);
    await salespersonPage.validateEditedSalespersonDataIsExist();
});

test('Validate activate and deactivate salesperson ( tags: @melaka-salesperson )', async ({page})=>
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
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber, email: await randomizer.RandomEmail()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.CloseSuccessAddSalespersonPopup();
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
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

test('add salesperson with valid data on tim sales page then subaccount accept the invitation (tags: @ss1 @e2e-create-sels-person-dekstop-staging-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{

    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_EMAIL'], password:process.env[env+'_SHOPMONITORING_3_PASSWORD'], name: 'Shop Monitoring Dummy'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(3);
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber, email: await randomizer.RandomEmail(), lastUpdate:'-', status:'', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const account = {email_title: ParentAccount.name + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: salesperson.email, name: salesperson.name};
    
    test.slow()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    // add salesperson
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.CloseSuccessAddSalespersonPopup();
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
    await salespersonPage.validateCantActiveToggleSalesperson(salesperson.name);
    // ke subaccount page
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    // validate data sama seperti di salesperson
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson)
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    await homePage.clickKeluarMenu();
    // go to setup password page by mailtrap
    const newTab = await mailTrap.subAccountSetupPassword(ParentAccount.name, account);
    // validate setup password
    await setupPassword.validateSetupPasswordPage(newTab, account.email);
    // input correct password and go to main dashboard
    await setupPassword.fillPassword(newTab, salesperson.password);
    await setupPassword.fillConfirmPassword(newTab, salesperson.password);
    await setupPassword.clickSaveButton(newTab);
    await setupPassword.validateGoToMainDashboard(newTab);
    await setupPassword.closePage(newTab);
    // login as parent
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    // validate can login as sub account
    await loginPage.loginWithCertainAccountToSaaSDashboard( salesperson.email, salesperson.password);
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson)
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Aktif')
    // go to tim sales page
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateEnabledToggleSalesperson(salesperson.name);
    await salespersonPage.validateCanActiveToggleSalesperson(salesperson.name);
    // go to sub account page
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    // Delete account
    await editProfilePage.hapusSubaccountByEmail(salesperson);
})

test('New user register with email that already use on salesperson email (tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly)', async({page})=>{
    const Email = {salesperson: 'salesperson@mail.com', parent: process.env[env+'_SHOPMONITORING_EMAIL']}
    const new_user_using_salesperson_email = {name:randomizer.RandomName(), email: Email.salesperson, phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    const new_user_using_parent_email = {name:randomizer.RandomName(), email: Email.parent, phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}

    await registerPage.goToRegisterPage()
    await registerPage.registerAsBrand(new_user_using_salesperson_email)
    await registerPage.validateEmailAlreadyRegisted()
    await registerPage.goToRegisterPage()
    await registerPage.registerAsBrand(new_user_using_parent_email)
    await registerPage.validateEmailAlreadyRegisted()
})

test('subaccount change email on subaccount page when subaccount already verify (tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{

    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_1_EMAIL'], password:process.env[env+'_SHOPMONITORING_1_PASSWORD'], name: 'Shop Monitoring Dummy 1'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(3);
    let salesperson = {name: 'Akun Change Email (Auto)', phone:phoneNumber, email: 'change1@sdet.com', lastupdate:'-', status: '-', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    let salesperson_update = {name: 'Akun Change Email (Auto)', phone:phoneNumber, email: 'change2@sdet.com', lastupdate:'-', status: '-', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const account = {email_title: ParentAccount.name + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: salesperson.email, name: salesperson.name};

    test.slow()
    // login as parent
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    // go to sub account page
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Aktif')
    await homePage.clickKeluarMenu();
    // login as salesperson's subaccount
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(salesperson.email, salesperson.password);
    // Change email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.newSuccessUpdateEmail(salesperson_update);
    // Redirect to Account Activation Page
    await accountActivationPage.validateAccountActivationPage(salesperson_update.email);
    // Keluar dari page
    await homePage.clickKeluarMenu();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateStatusSubaccount(salesperson_update, salesperson_update.status = 'Kadaluwarsa')
    await homePage.clickKeluarMenu();
    // Verify email
    await mailTrap.verifyEmail(salesperson_update.email);
    // validate setelah verify email
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateStatusSubaccount(salesperson_update, salesperson.status = 'Aktif')
    // Back to default
    await homePage.clickKeluarMenu();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(salesperson_update.email, salesperson.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.newSuccessUpdateEmail(salesperson);
    await accountActivationPage.validateAccountActivationPage(salesperson.email);
    await homePage.clickKeluarMenu();
    await mailTrap.verifyEmailWithoutLogin(salesperson.email);
})

test('Parent Account resend email for sub account with status Undangan Kedaluwarsa, validate status changed to Menunggu Konfirmasi ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly )', async({page}) => {

    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_1_EMAIL'], password:process.env[env+'_SHOPMONITORING_1_PASSWORD'], name: 'Shop Monitoring Dummy 1'}
    const subaccount = {email:'waitconfirm_001@sdet.com', name:'Account for menunggu konfirmasi'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    // Validate sub account with status Undangan Kedaluwarsa
    let index = await editProfilePage.getIndexByEmail(subaccount.email)
    await editProfilePage.validateStatusAkunIsUndanganKadaluarsa(index);
    await editProfilePage.clickKirimUlangUndangan(index);
    // Validate status account is changed to Menunggu Konfirmasi
    await editProfilePage.validateStatusAkunIsMenungguKonfirmasi(index);
    // Go to salesperson page and validate togggle can't be set active inactive
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateCantActiveToggleSalesperson(subaccount.name);


});

test('Parent account add new salesperson when sub account already reach the limit ( tags: @ss2 @e2e-create-sels-person-dekstop-staging-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly)', async({page}) => {
// ini udah capai limit jumlah akun sels sebanyak 5, apus salah satu trus add 1 lagi akun yang sama
    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_3_EMAIL'], password:process.env[env+'_SHOPMONITORING_1_PASSWORD'], name: 'Shop Monitoring Dummy 2'}
    const salesperson = {name: 'Akun Reach Limit', phone:'9999999997', email: 'reach@sdet.com', lastupdate:'-', status: '-', password:process.env[env+'_SHOPMONITORING_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateReachLimitPopup();
    await salespersonPage.clickOkLimitPopup();
    await salespersonPage.deleteSalesperson(salesperson);
    await salespersonPage.validateDeletePopUp(salesperson);
    await salespersonPage.clickConfirmDelete(salesperson);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountAlsoDeleted(salesperson);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.CloseSuccessAddSalespersonPopup();
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
})

test('Parent account delete inactive status salesperson via Tim sales page then register new user with that salesperson email ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly)', async({page}) => {

    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_EMAIL'], password:process.env[env+'_SHOPMONITORING_PASSWORD'], name: 'Shop Monitoring Dummy'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(2);
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber, email: await randomizer.RandomEmail(), lastupdate:'-', status: 'Menunggu Konfirmasi', statusActive: 'Aktif', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const new_user_using_salesperson_email = {name:randomizer.RandomName(), email: salesperson.email, phone: salesperson.phone, password:salesperson.password, businessName: randomizer.RandomBusinessName()}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.DirectToSubaccountPageButton();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    // Tim Sales Page -> delete account
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateDataInSalesperson(salesperson);
    await salespersonPage.deleteSalesperson(salesperson);
    await salespersonPage.validateDeletePopUp(salesperson);
    await salespersonPage.clickCancelDelete(salesperson);
    await salespersonPage.deleteSalesperson(salesperson);
    await salespersonPage.validateDeletePopUp(salesperson);
    await salespersonPage.clickConfirmDelete(salesperson);
    await salespersonPage.validateDeleteSalespersonSuccess(salesperson);
    // Subaccount Page -> add subaccount -> delete
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateSubaccountAlsoDeleted(salesperson);
    await editProfilePage.clickTambahAkun();
    await buatAkunTambahanPage.fillNameAndEmail(salesperson.name, salesperson.email);
    await buatAkunTambahanPage.selectWarehouseRolesTemplate();
    await buatAkunTambahanPage.clickSimpanButton();
    await buatAkunTambahanPage.validateModalConfirmation(salesperson.name, salesperson.email);
    await buatAkunTambahanPage.validateRoleSelectionInModalConfirmation('warehouse');
    await buatAkunTambahanPage.clickModalConfirmSimpanButton();
    await buatAkunTambahanPage.validateGoToSubAccount();
    await editProfilePage.hapusSubaccountByEmail(salesperson);
    // logout -> register new user -> can login
    await homePage.clickKeluarMenu();
    await registerPage.goToRegisterPage()
    await registerPage.registerAsBrand(new_user_using_salesperson_email)
    await accountActivationPage.validateAccountActivationPage(new_user_using_salesperson_email.email)
})

test('Parent account delete inactive status salesperson via subaccount page ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly )', async({page}) => {

    const ParentAccount = {email:process.env[env+'_CATALOG_4_USERNAME'], password:process.env[env+'_CATALOG_4_PASSWORD'], name: 'Catalog Integration 4'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(3);
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber, email: await randomizer.RandomEmail(), lastupdate:'-', status: 'Menunggu Konfirmasi', statusActive: 'Aktif', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const new_user_using_salesperson_email = {name:randomizer.RandomName(), email: salesperson.email, phone: salesperson.phone, password:salesperson.password, businessName: randomizer.RandomBusinessName()}

    test.slow()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.CloseSuccessAddSalespersonPopup();
    // Sub account page -> delete
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    await editProfilePage.hapusSubaccountByEmail(salesperson);
    await editProfilePage.validateSubaccountAlsoDeleted(salesperson);
    // Tim Sales Page -> add -> validate data is avail on Tim sales page
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateDataInSalesperson(salesperson);
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.CloseSuccessAddSalespersonPopup();
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    // delete
    await editProfilePage.hapusSubaccountByEmail(salesperson);
})

test('[DEFECT SANS-573] Parent account delete salesperson via tim sales page when salespersons subaccount change name and email ( tags: @catalog-support-r2-defect )', async({page}) => {
    
    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_EMAIL'], password:process.env[env+'_SHOPMONITORING_PASSWORD'], name: 'Shop Monitoring Dummy'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(1);
    console.log(phoneNumber);
    let email = await randomizer.RandomEmail()
    let name = await randomizer.RandomName()
    const salesperson = {name: name, phone:phoneNumber, email: email, lastupdate:'-', status: 'Menunggu Konfirmasi', statusActive: 'Aktif', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const new_user_using_salesperson_email = {name:await randomizer.RandomName(), email: await randomizer.RandomEmail(), phone: await phoneNumber.toString().substring(1), password:salesperson.password, businessName: await randomizer.RandomBusinessName()}
    const account = {email_title: ParentAccount.name + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: salesperson.email, name: salesperson.name};

    test.slow()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.CloseSuccessAddSalespersonPopup();
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
    await homePage.clickKeluarMenu();
    // setup password
    const newTab = await mailTrap.subAccountSetupPassword(ParentAccount.name, account);
    await setupPassword.validateSetupPasswordPage(newTab, account.email);
    await setupPassword.fillPassword(newTab, salesperson.password);
    await setupPassword.fillConfirmPassword(newTab, salesperson.password);
    await setupPassword.clickSaveButton(newTab);
    await setupPassword.validateGoToMainDashboard(newTab);
    await setupPassword.closePage(newTab);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    // login as salesperson's subaccount
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard( salesperson.email, salesperson.password);
    // Change name and phone
    await homePage.clickEditProfileMenu();
    await editProfilePage.sucessUpdateNameAndPhoneNumber(new_user_using_salesperson_email);
    // change email 
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.newSuccessUpdateEmail(new_user_using_salesperson_email);
    // Redirect to Account Activation Page
    await accountActivationPage.validateAccountActivationPage(new_user_using_salesperson_email.email);
    // Keluar Subaccount -> login as Parent -> validate subaccount status -> validate salesperson status -> delete
    await homePage.clickKeluarMenu();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(new_user_using_salesperson_email);
    await editProfilePage.validateStatusSubaccount(new_user_using_salesperson_email, new_user_using_salesperson_email.status = 'Kadaluwarsa')
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateDataInSalesperson(new_user_using_salesperson_email);
    await salespersonPage.deleteSalesperson(new_user_using_salesperson_email);
    await salespersonPage.validateDeletePopUp(new_user_using_salesperson_email);
    await salespersonPage.clickConfirmDelete(new_user_using_salesperson_email);
    await salespersonPage.validateDeleteSalespersonSuccess(new_user_using_salesperson_email);
})

test('Parent account delete salesperson via subaccount page when salespersons subaccount change name and email ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly )', async({page}) => {

    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_1_EMAIL'], password:process.env[env+'_SHOPMONITORING_PASSWORD'], name: 'Shop Monitoring Dummy 1'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(1);
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber, email: await randomizer.RandomEmail(), lastupdate:'-', status: 'Menunggu Konfirmasi', statusActive: 'Aktif', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const new_user_using_salesperson_email = {name: await randomizer.RandomName(), email: await randomizer.RandomEmail(), phone: phoneNumber.toString().substring(1), password:salesperson.password, businessName: await randomizer.RandomBusinessName()}
    const account = {email_title: ParentAccount.name + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: salesperson.email, name: salesperson.name};

    test.slow()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.DirectToSubaccountPageButton();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    await homePage.clickKeluarMenu();
    // setup password
    const newTab = await mailTrap.subAccountSetupPassword(ParentAccount.name, account);
    await setupPassword.validateSetupPasswordPage(newTab, account.email);
    await setupPassword.fillPassword(newTab, salesperson.password);
    await setupPassword.fillConfirmPassword(newTab, salesperson.password);
    await setupPassword.clickSaveButton(newTab);
    await setupPassword.validateGoToMainDashboard(newTab);
    await setupPassword.closePage(newTab);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    // login as salesperson's subaccount
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(salesperson.email, salesperson.password);
    // Change name and phone
    await homePage.clickEditProfileMenu();
    await editProfilePage.sucessUpdateNameAndPhoneNumber(new_user_using_salesperson_email);
    // change email 
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.newSuccessUpdateEmail(new_user_using_salesperson_email);
    // Redirect to Account Activation Page
    await accountActivationPage.validateAccountActivationPage(new_user_using_salesperson_email.email);
    // Keluar Subaccount -> login as Parent -> validate salesperson status -> validate subaccount status -> delete
    await homePage.clickKeluarMenu();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.validateDataInSalesperson(new_user_using_salesperson_email);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateSubaccountSameWithSalespersonData(new_user_using_salesperson_email);
    await editProfilePage.validateStatusSubaccount(new_user_using_salesperson_email, new_user_using_salesperson_email.status = 'Kadaluwarsa')
    await editProfilePage.hapusSubaccountByEmail(new_user_using_salesperson_email);
    await editProfilePage.validateSubaccountAlsoDeleted(new_user_using_salesperson_email);
})

test('Salespersons subaccount delete theirself via tim sales page when has access into Tim sales page ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly )', async({page}) => {

    const ParentAccount = {email:process.env[env+'_SHOPMONITORING_1_EMAIL'], password:process.env[env+'_SHOPMONITORING_PASSWORD'], name: 'Shop Monitoring Dummy 1'}
    let phoneNumber = await randomizer.RandomPhoneNumber()
    phoneNumber= phoneNumber.toString().substring(3);
    const salesperson = {name: await randomizer.RandomName(), phone:phoneNumber, email: await randomizer.RandomEmail(), lastupdate:'-', status: 'Menunggu Konfirmasi', statusActive: 'Aktif', password:process.env[env+'_SHOPMONITORING_PASSWORD']}
    const account = {email_title: ParentAccount.name + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: salesperson.email, name: salesperson.name};

    test.slow()
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    console.log(salesperson.name);
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.DirectToSubaccountPageButton();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson);
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    await homePage.clickKeluarMenu();
    // setup password
    console.log(account.name);
    const newTab = await mailTrap.subAccountSetupPassword(ParentAccount.name, account);
    await setupPassword.validateSetupPasswordPage(newTab, account.email);
    await setupPassword.fillPassword(newTab, salesperson.password);
    await setupPassword.fillConfirmPassword(newTab, salesperson.password);
    await setupPassword.clickSaveButton(newTab);
    await setupPassword.validateGoToMainDashboard(newTab);
    await setupPassword.closePage(newTab);
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    // login as parent account to change access
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(ParentAccount.email, ParentAccount.password);
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.clickUbahPengaturanByEmail(salesperson)
    await editAkunTambahan.validateUbahAkunTambahanForm(salesperson.name, salesperson.email);
    await editAkunTambahan.clickTimSalesAccess();
    await editAkunTambahan.clickSimpanButton();
    await editAkunTambahan.validateModalConfirmationEditAccount(salesperson.name, salesperson.email);
    await editAkunTambahan.clickModalSimpanButton();
    await homePage.clickKeluarMenu();
    // login as salesperson's subaccount
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(salesperson.email, salesperson.password);
    await homePage.goToTimSalesURL();
    await salespersonPage.validateDataInSalesperson(salesperson);
    await salespersonPage.deleteSalesperson(salesperson);
    await salespersonPage.validateDeletePopUp(salesperson);
    await salespersonPage.clickConfirmDelete(salesperson);
    await salespersonPage.validateDeleteTheirSelf();
})

test('HQ add new salesperson and validate the salesperson is not displayed in branch account ( tags: @hq-creates-tim-sales )', async ({page})=>
{
    const account = {email:'cessanatural2@gmail.com', password:'masuk123'}
    const organization_data = {organization_name: 'Cessa', branch_name: 'Cessa Pusat'}
    const headquarter_data = {email:'headquartercessa@gmail.com', password:'masuk123'}
    const salesperson = {
        name: await randomizer.RandomName(), 
        phone: await randomizer.RandomPhoneNumber(), 
        email: await randomizer.RandomEmail()
    }
    
    test.slow()
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginAsHeadquarterUser(headquarter_data.email, headquarter_data.password)
    await homePage.goToTimSalesMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
    await salespersonPage.validateLocationOnTimSalesPage(organization_data, salesperson);
    // Checking sales data matched in subaccount page
    await loginPage.goToSubAccountTabProfilePage(); 
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson)
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    await homePage.clickKeluarMenu();

    //login as a branch to validate salesperson from HQ is not displayed
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await salespersonPage.validateHqSalesNotDisplayed(salesperson);

    //login as an HQ to delete salesperson
    await homePage.clickKeluarMenu();
    await loginPage.loginAsHeadquarterUser(headquarter_data.email, headquarter_data.password)
    await homePage.goToTimSalesMenu();
    await salespersonPage.deleteSalesperson(salesperson);
    await salespersonPage.validateDeletePopUp(salesperson);
    await salespersonPage.clickConfirmDelete(salesperson);
    await salespersonPage.validateDeleteSalespersonSuccess(salesperson);
});

test('Branch add new salesperson and validate the salesperson is also displayed in HQ account ( tags: @branch-creates-tim-sales )', async ({page})=>
{
    const account = {email:'cessanatural2@gmail.com', password:'masuk123'}
    const organization_data = {organization_name: 'Cessa', branch_name: 'Cessa 1'}
    const headquarter_data = {email:'headquartercessa@gmail.com', password:'masuk123'}
    const salesperson = {
        name: await randomizer.RandomName(), 
        phone: await randomizer.RandomPhoneNumber(), 
        email: await randomizer.RandomEmail(), 
    }
    
    test.slow()
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.clickAddSalespersonButton();
    await salespersonPage.addNewSalespersonWithValidData(salesperson);
    await salespersonPage.validateFirstAddSalespersonSuccess(salesperson);
   // Checking sales data matched in subaccount page
    await loginPage.goToSubAccountTabProfilePage(); 
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateSubaccountSameWithSalespersonData(salesperson)
    await editProfilePage.validateStatusSubaccount(salesperson, salesperson.status = 'Menunggu Konfirmasi')
    await homePage.clickKeluarMenu();

    //login as an HQ to validate salesperson from branch is displayed
    await loginPage.loginAsHeadquarterUser(headquarter_data.email, headquarter_data.password)
    await salespersonPage.validateBranchSalesIsDisplayed(salesperson);
    await salespersonPage.validateHqPermissionOnBranchSalesData();
    await salespersonPage.validateLocationOnTimSalesPage(organization_data, salesperson);
    await salespersonPage.headquarterFilterSalesByBranch(organization_data);
    await salespersonPage.verifyLocationHasBeenFilteredOnTimSalesPage (organization_data);

    //login as branch to delete salesperson
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToSalespersonMenu();
    await salespersonPage.deleteSalesperson(salesperson);
    await salespersonPage.validateDeletePopUp(salesperson);
    await salespersonPage.clickConfirmDelete(salesperson);
    await salespersonPage.validateDeleteSalespersonSuccess(salesperson);

    //login as an HQ to validate salesperson is deleted
    await homePage.clickKeluarMenu();
    await loginPage.loginAsHeadquarterUser(headquarter_data.email, headquarter_data.password)
    await salespersonPage.validateHqSalesNotDisplayed(salesperson);
});

