const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saasDashboard, editProfilePage, loginPage, homePage, editAkunTambahan, env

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

test('Parent Account - Validate Ubah Akun Tambahan form page ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11320/Validate Ubah Pengaturan Akun Tambahan form page
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account edit sub account, when user dont change access, validate Simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Validate parent account cannot edit name and email of sub account.txt
    */
    const account = {email:'', password:''};
    const subaccount = {email: '', name: ''};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click ubah pengaturan
    await editProfilePage.clickUbahPengaturan(subaccount.email);
    await editAkunTambahan.validateUbahAkunTambahanForm(subaccount.name, subaccount.email);
});

test('Parent Account - Validate edit akun tambahan ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account edit sub account, when user change 1 access, validate Simpan button is enabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account edit sub account with 2 access, when parent disabled 1 access and enabled again the same access, validate Simpan button is disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/User edit access using roles template, validate checkmark access.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/User edit access by manual check, validate checkmark access.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/User edit access using roles template and change template access, validate checkmark access and template peran become Tidak pakai template.txt
    */
    const account = {email:'', password:''};
    const subaccount = {email: '', name: ''};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click ubah pengaturan
    await editProfilePage.clickUbahPengaturan(subaccount.email);
    await editAkunTambahan.validateUbahAkunTambahanForm(subaccount.name, subaccount.email);
    // Check and unchecked access
    // await editAkunTambahan.clickProductAccess();
    // await editAkunTambahan.clickProductAccess();
    // Choose cashier template
    await editAkunTambahan.selectCashierRolesTemplate();
    // Check product access
    await editAkunTambahan.clickProductAccess();
    await editAkunTambahan.validateRolesTemplateIsTidakPakaiTemplate();
});

