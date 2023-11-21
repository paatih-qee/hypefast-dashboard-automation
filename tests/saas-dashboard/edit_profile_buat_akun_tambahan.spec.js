const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saasDashboard, landingPage, editProfilePage, loginPage, homePage, buatAkunTambahanPage, env

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    buatAkunTambahanPage = saasDashboard.getBuatAkunTambahanPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Parent account - Validate Buat Akun Tambahan empty state form page ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11314/User go to Buat Akun Tambahan page, validate empty state page.txt
    */
    const account = {email:'', password:''};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Tambah Akun button
    await editProfilePage.clickTambahAkun();
    // Validate empty state form
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
});

test('Parent account - Validate Buat Akun Tambahan empty state form page and validate name and email fields ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11314/User go to Buat Akun Tambahan page, validate empty state page.txt
    */
    const account = {email:'', password:''};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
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
    // Validate fill email with incorrect format
    await buatAkunTambahanPage.fillNameAndEmail('test', 'tesgmail.com');
    await buatAkunTambahanPage.validateEmailErrorMessage();
});