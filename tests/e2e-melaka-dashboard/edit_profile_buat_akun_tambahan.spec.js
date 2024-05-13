const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saasDashboard, editProfilePage, loginPage, homePage, buatAkunTambahanPage, env, mailTrap, setupPassword

//jalan palarel
//dekstop aja
//staging only, bisa di prod tapi ga ada akunnya
//user khusus ga di pake user lain dan otomesen lain
//@e2e-edit-profile-add-subaccount-staging-dekstop-paralel

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    buatAkunTambahanPage = saasDashboard.getBuatAkunTambahanPage();
    mailTrap = saasDashboard.getMailtrapPage();
    setupPassword = saasDashboard.getSubAccountSetupPasswordPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Parent account - Validate Buat Akun Tambahan empty state form page, access from empty state Akun Tambahan tab ( tags: @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11314/User go to Buat Akun Tambahan page, validate empty state page.txt
    */
   // kedobel karena cuma cek empty state
    const account = {email:'verified@mail.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanTabEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
});

test('Parent account - Validate user fill name and email fields for Buat Akun Tambahan form page ( tags: @e2e-edit-profile-add-subaccount-staging-dekstop-paralel @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11314/Validate user can fill name with minimum 3 chars.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/Validate user can fill name with less than 50 chars.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/Validate user can fill name with special chars.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/Validate user can fill email with correct email format.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/User fill name with less than 3 chars, validate error message.txt
        - testcase/melaka/multiple-accounts/User fill name with more than 50 chars, validate error message.txt
        - testcase/melaka/multiple-accounts/User fill email with wrong email format, validate error message.txt
    */
    const account = {email:'parent.account4@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tabs
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Validate fill name and email with incorrect format
    await buatAkunTambahanPage.fillNameAndEmail('av', 'tesmail.com');
    await buatAkunTambahanPage.validateNameErrorMessage();
    await buatAkunTambahanPage.validateEmailErrorMessage();
    // Validate fill name with incorrect format
    await buatAkunTambahanPage.fillNameAndEmail('av', 'tes@gmail.com');
    await buatAkunTambahanPage.validateNameErrorMessage();
    await buatAkunTambahanPage.fillNameAndEmail('tes lebih dari 50 chars tes lebih dari 50 chars tes lebih dari 50 chars tes lebih dari 50 chars tes lebih dari 50 chars tes lebih dari 50 chars tes lebih dari 50 chars', 'tes@gmail.com');
    await buatAkunTambahanPage.validateNameErrorMessage();
    // Validate fill email with incorrect format
    await buatAkunTambahanPage.fillNameAndEmail('test', 'tesgmail.com');
    await buatAkunTambahanPage.validateEmailErrorMessage();
    // Validate fill name and email with correct format
    await buatAkunTambahanPage.fillNameAndEmail('test123##$$', 'test@mail.com');
    await buatAkunTambahanPage.fillNameAndEmail('test', 'test@mail.com');

});

test('Parent account - Validate data reset when click Kembali button in Buat Akun Tambahan form page ( tags: @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11314/User fill name and email, when user click kembali, validate data is not saved.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/User fill name and email, when user click kembali and click Tambah Akun button, validate data will be reset.txt
        - testcase/melaka/multiple-accounts/SAAS-11316/User fill all required information in the form, when user click Kembali button, validate sub account is not saved.txt
        - testcase/melaka/multiple-accounts/SAAS-11316/User fill all required information in the form, when user click Kembali button and user click Buat Akun Tambahan button, validate all fields will be reset.txt
    */
    const account = {email:'parent.account4@sdet.com', password:'Testingdev123!'};
    const sub_account = {name:'test123', email:'test123@gmail.com'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Fill name and email fields
    await buatAkunTambahanPage.fillNameAndEmail(sub_account.name, sub_account.email);
    await buatAkunTambahanPage.selectFinanceRolesTemplate();
    await buatAkunTambahanPage.validateFormIsFilled(sub_account.name, sub_account.email);
    // Click Kembali button
    await buatAkunTambahanPage.clickKembaliButton();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate form is empty
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
});

test('Parent account - Validate user choose all template roles ( tags: @e2e-edit-profile-add-subaccount-staging-dekstop-paralel @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11315/User click template peran dropdown, validate user see option (Tidak pakai template, Manager, Sales, Warehouse, Marketing, Finance, Cashier).txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose Manager as template, validate user will see checkmark on all access.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose Sales as template, validate checked on selected access template.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose Warehouse as template, validate checked on selected access template.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose Marketing as template, validate checked on selected access template.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose Finance as template, validate checked on selected access template.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose Cashier as template, validate checked on selected access template.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User check Berikan semua akses option, validate all option are checked.txt
    */
    const account = {email:'pos1@sdet.com', password:'Testingdev123!'};
    const sub_account = {name:'test111', email:'test111@gmail.com'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Fill name and email fields
    await buatAkunTambahanPage.fillNameAndEmail(sub_account.name, sub_account.email);
    // Choose manager roles
    await buatAkunTambahanPage.selectManagerRolesTemplate();
    // Choose sales roles
    await buatAkunTambahanPage.selectSalesRolesTemplate();
    // Choose warehouse roles
    await buatAkunTambahanPage.selectWarehouseRolesTemplate();
    // Choose marketing roles
    await buatAkunTambahanPage.selectMarketingRolesTemplate();
    // Choose finance roles
    await buatAkunTambahanPage.selectFinanceRolesTemplate();
    // Choose cashier roles
    await buatAkunTambahanPage.selectCashierRolesTemplate();
    // Click berikan semua akses
    await buatAkunTambahanPage.clickBerikanSemuaAkses();
});

test('Parent account - Edit roles template, validate roles template become Tidak Pakai Template ( tags: @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose roles template, when user edit the template access, validate roles template become 'Tidak pakai template'.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User can choose access using manual check.txt
    */
    
    const account = {email:'parent.account4@sdet.com', password:'Testingdev123!'};
    const sub_account = {name:'test321', email:'test321@gmail.com'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Fill name and email fields
    await buatAkunTambahanPage.fillNameAndEmail(sub_account.name, sub_account.email);
    // Choose manager roles
    await buatAkunTambahanPage.selectSalesRolesTemplate();
    await buatAkunTambahanPage.clickProdukCheckBox();
    await buatAkunTambahanPage.validateTidakPakaiTemplateRoleIsActive();
});

test('Parent account - Validate information in Modal Confirmation is correct ( tags: @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11315/User fills name, email (not yet registered), and choose 1 access, validate see simpan button is enabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User fills name, email (not yet registered), and choose 1 access, validate the information in confirmation pop up.txt
        - testcase/melaka/multiple-accounts/SAAS-11315/User choose roles template, validate roles selection in pop up confirmation.txt
    */
   // ga perlu karena tercover test lain
        const account = {email:'parent.account4@sdet.com', password:'Testingdev123!'};
        const sub_account = {name:'test', email:'test@gmail.com'};
        // Go to login page
        await loginPage.goToLoginPage();
        await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
        await homePage.clickEditProfileMenu();
        // Click akun tambahan tab
        await editProfilePage.goToAkunTambahanTab();
        await editProfilePage.validateDisclaimerPopUp();
        await editProfilePage.validateAkunTambahanNoEmptyState();
        // Click Tambah Akun button
        await editProfilePage.clickTambahAkun();
        // Validate empty state form
        await buatAkunTambahanPage.validateBuatAkunTambahanForm();
        await buatAkunTambahanPage.validateHakAksesCheckboxes();
        // Fill name and email fields
        await buatAkunTambahanPage.fillNameAndEmail(sub_account.name, sub_account.email);
        // Select warehouse template role
        await buatAkunTambahanPage.selectWarehouseRolesTemplate();
        // Click simpan button
        await buatAkunTambahanPage.clickSimpanButton();
        // Validate information in modal confirmation
        await buatAkunTambahanPage.validateModalConfirmation(sub_account.name, sub_account.email);
        await buatAkunTambahanPage.validateRoleSelectionInModalConfirmation('warehouse');
});

test('Parent account - Validate user fill registered email fields for Buat Akun Tambahan form page ( tags: @e2e-edit-profile-add-subaccount-staging-dekstop-paralel @multiple-users-add-account @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11316/Validate parent account successfully submit, and sub account get invitation email and status will be 'Menunggu Konfirmasi'.txt
        - testcase/melaka/multiple-accounts/SAAS-11316/Parent account input same sub account that they already added, validate account cannot be submitted.txt
    */
    const account = {email:'parent.account4@sdet.com', password:'Testingdev123!'};
    const registered_sub_account = {name:'test', email:'sub.account1a@sdet.com'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Fill name and email fields
    await buatAkunTambahanPage.fillNameAndEmail(registered_sub_account.name, registered_sub_account.email);
    // Select warehouse template role
    await buatAkunTambahanPage.selectWarehouseRolesTemplate();
    // Click simpan button
    await buatAkunTambahanPage.clickSimpanButton();
    // Click simpan button in modal
    await buatAkunTambahanPage.clickModalConfirmSimpanButton();
    // Validate error in form page
    await buatAkunTambahanPage.validateEmailAlreadyRegisteredErrorMessage();
});

test('Parent account - User successfully submit sub account, validate sub account status is Menunggu Konfirmasi and delete the sub account ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11316/Validate parent account successfully submit, and sub account get invitation email and status will be 'Menunggu Konfirmasi'.txt
        - testcase/melaka/multiple-accounts/SAAS-11321/Parent account delete sub account with status Menunggu Konfirmasi, validate sub account is deleted.txt
    */
   // ga di jalanin
    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    const sub_account = {name:'test', email:'will_be_deleted@sdet.com', index: 3};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Fill name and email fields
    await buatAkunTambahanPage.fillNameAndEmail(sub_account.name, sub_account.email);
    // Select warehouse template role
    await buatAkunTambahanPage.selectWarehouseRolesTemplate();
    // Click simpan button
    await buatAkunTambahanPage.clickSimpanButton();
    // Validate information in modal confirmation
    await buatAkunTambahanPage.validateModalConfirmation(sub_account.name, sub_account.email);
    await buatAkunTambahanPage.validateRoleSelectionInModalConfirmation('warehouse');
    await buatAkunTambahanPage.clickModalConfirmSimpanButton();
    await buatAkunTambahanPage.validateGoToSubAccount();
    // Delete account
    await editProfilePage.clickHapusAkun(sub_account.index);
    await editProfilePage.validateDeleteAccPopUpModal(sub_account.name, sub_account.email);
    await editProfilePage.clickHapusAkunButton();
});

test('[flaky] Sub Account - User add sub account until setup password page validate sub account success login and then user delete sub account ( tags: @epo1 @e2e-edit-profile-add-subaccount-staging-dekstop-paralel @multiple-users-add-account @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    
    /* Test Cases Link:
        - testcase/melaka/multiple-accounts/SAAS-11316/Validate parent account successfully submit, and sub account get invitation email and status will be 'Menunggu Konfirmasi'.txt
        - testcase/melaka/multiple-accounts/SAAS-11321/Parent account delete sub account with status Menunggu Konfirmasi, validate sub account is deleted.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/Validate sub account email value is correct.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password with combination alphabet and number but less than 8 chars, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password using with more than 8 chars but alphabet only, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password using with more than 8 chars but number only, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User confirm password with different password, validate error message and simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-10018/User fill password and confirm password without error, when user click submit, validate user redirect to dashboard.txt
    */
   //flaky karena sering gagal di tengah nyangkut, dan juga kadang gagal karena mail trap, biasanya penuh di akun tambahan , apus aja 1
    test.slow();
    const parentAccount = {name: 'Parent Account 2', email: 'parent.account2@sdet.com', password: 'Testingdev123!'};
    const sub_account = {name: randomizer.RandomName(), email: randomizer.RandomEmail(), index: 3};
    const account = {email_title: parentAccount.name + ' Telah Mengundangmu Untuk Bergabung di Melaka!', email: await sub_account.email, name: await sub_account.name};
    // // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(parentAccount.email, parentAccount.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Fill name and email fields
    await buatAkunTambahanPage.fillNameAndEmail(await sub_account.name, await sub_account.email);
    // Select warehouse template role
    await buatAkunTambahanPage.selectSalesRolesTemplate();
    // Click simpan button
    await buatAkunTambahanPage.clickSimpanButton();
    // Validate information in modal confirmation
    await buatAkunTambahanPage.validateModalConfirmation(await sub_account.name, await sub_account.email);
    await buatAkunTambahanPage.validateRoleSelectionInModalConfirmation('sales');
    await buatAkunTambahanPage.clickModalConfirmSimpanButton();
    // this step to handle Defect SAAS-13217
    await homePage.clickKeluarMenu();
    // go to setup password page by mailtrap
    const newTab = await mailTrap.subAccountSetupPassword(parentAccount.name, account);
    // validate setup password
    await setupPassword.validateSetupPasswordPage(newTab, account.email);
    // validate input wrong 
    await setupPassword.fillPassword(newTab, 'abc123');
    await setupPassword.validatePasswordErrorMessage(newTab);
    await setupPassword.fillPassword(newTab, 'abcdefghijkl');
    await setupPassword.validatePasswordErrorMessage(newTab);
    await setupPassword.fillPassword(newTab, '123456789');
    await setupPassword.validatePasswordErrorMessage(newTab);
    await setupPassword.fillPassword(newTab, 'abcd1234');
    await setupPassword.fillConfirmPassword(newTab, '!@#$%asa1234');
    await setupPassword.validateConfirmPasswordErrorMessage(newTab);
    // input correct password and go to main dashboard
    await setupPassword.fillPassword(newTab, 'Testingdev123!');
    await setupPassword.fillConfirmPassword(newTab, 'Testingdev123!');
    await setupPassword.clickSaveButton(newTab);
    await setupPassword.validateGoToMainDashboard(newTab);
    await setupPassword.closePage(newTab);
    // login as parent
    await loginPage.goToLoginPage();
    await homePage.clickKeluarMenu();
    // validate can login as sub account
    await loginPage.loginWithCertainAccountToSaaSDashboard(await sub_account.email, 'Testingdev123!');
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(parentAccount.email, parentAccount.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    await editProfilePage.validateStatusAkunIsAktif(sub_account.index);
    // Delete account
    await editProfilePage.clickPilihAkunBasedOnEmail(await sub_account.email);
    await editProfilePage.selectDeleteAkun();
    await editProfilePage.validateDeleteAccPopUpModal(await sub_account.name, await sub_account.email);
    await editProfilePage.clickHapusAkun();
});