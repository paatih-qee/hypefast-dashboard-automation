const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saasDashboard, editProfilePage, loginPage, homePage, editAkunTambahan, env

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    editAkunTambahan = saasDashboard.getEditAkunTambahanPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Parent Account - Validate Ubah Akun Tambahan form page ( tags: @multiple-users-edit-account )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11320/Validate Ubah Pengaturan Akun Tambahan form page
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account edit sub account, when user dont change access, validate Simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Validate parent account cannot edit name and email of sub account.txt
    */
    const account = {email:'parent.account1@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: 'sub.account1a@sdet.com', name: 'Sub Account 1A'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click ubah pengaturan
    await editProfilePage.clickUbahPengaturan(subaccount.email);
    await editAkunTambahan.validateUbahAkunTambahanForm(subaccount.name, subaccount.email);
});

test('Parent Account - Validate edit access akun tambahan ( tags: @multiple-users-edit-account )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account edit sub account, when user change 1 access, validate Simpan button is enabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account edit sub account with 2 access, when parent disabled 1 access and enabled again the same access, validate Simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/User edit access using roles template, validate checkmark access.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/User edit access by manual check, validate checkmark access.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/User edit access using roles template and change template access, validate checkmark access and template peran become Tidak pakai template.txt
    */
    const account = {email:'parent.account1@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: 'sub.account1a@sdet.com', name: 'Sub Account 1A'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click ubah pengaturan
    await editProfilePage.clickUbahPengaturan(subaccount.email);
    await editAkunTambahan.validateUbahAkunTambahanForm(subaccount.name, subaccount.email);
    // Edit 1 access
    await editAkunTambahan.clickProductAccess();
    await editAkunTambahan.validateSimpanButtonIsEnabled();
    // Back to default
    await editAkunTambahan.clickProductAccess();
    await editAkunTambahan.validateSimpanButtonIsDisabled();
    // Edit using roles
    await editAkunTambahan.selectManagerRolesTemplate();
    await editAkunTambahan.selectSalesRolesTemplate();
    await editAkunTambahan.selectWarehouseRolesTemplate();
    await editAkunTambahan.selectMarketingRolesTemplate();
    await editAkunTambahan.selectFinanceRolesTemplate();
    await editAkunTambahan.selectCashierRolesTemplate();
    // Edit roles template
    await editAkunTambahan.clickProductAccess();
    await editAkunTambahan.validateTidakPakaiTemplateRoleIsActive();

});

test('Parent Account - User edit access based on roles, validate modal confirmation pop up is correct ( tags: @multiple-users-edit-account )', async({page}) => {
    const account = {email:'parent.account1@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: 'sub.account1a@sdet.com', name: 'Sub Account 1A'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click ubah pengaturan
    await editProfilePage.clickUbahPengaturan(subaccount.email);
    await editAkunTambahan.validateUbahAkunTambahanForm(subaccount.name, subaccount.email);
    // Change access to Warehouse Roles
    await editAkunTambahan.selectWarehouseRolesTemplate();
    // Click save button
    await editAkunTambahan.clickSimpanButton();
    // Validate information in modal confirmation
    await editAkunTambahan.validateModalConfirmationEditAccount(subaccount.name, subaccount.email);
    await editAkunTambahan.validateRoleSelectionInModalConfirmationEditAccount('warehouse');
})

test('Parent Account - User edit 1 access, validate successfully edit access', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11980/Parent account change 1 access to sub account, validate user successfully edit account.txt
    */
    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: '', name: ''};

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click ubah pengaturan
    await editProfilePage.clickUbahPengaturan(subaccount.email);
    await editAkunTambahan.validateUbahAkunTambahanForm(subaccount.name, subaccount.email);
});

test('Parent Account - User edit based on roles, validate successfully edit access', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11980/Parent account edit based on roles, validate access result.txt
    */
    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: '', name: ''};
});

test('Parent Account - User edit by manually select, validate successfully edit access', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11980/Parent account edit by manually select, validate access result.txt
    */
    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: '', name: ''};
});

test('Parent Account - User edit by select template roles and edit the template, validate successfully edit access', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11980/Parent account edit by manually select, validate access result.txt
    */
    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    const subaccount = {email: '', name: ''};
});