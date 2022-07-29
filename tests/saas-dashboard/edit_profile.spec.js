const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');
const random_string = require('../../helper/randomizer_user_saas');
const update_general_information_data = {name: random_string.RandomName(), phone: random_string.RandomPhoneNumber()};
const update_to_old_general_information_data = {name: 'Verified Account Name', phone: '081281337728'};
const register_data = {email: random_string.RandomEmail(), name: random_string.RegisterRandomName(), password: random_string.RandomPassword()};
const update_email_data = random_string.RandomEmail();
const update_password_data = {new_password: random_string.RandomPassword(), }


test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    homePage = saasDashboard.getHomePage();
    registerPage = saasDashboard.getRegisterPage();
});

test('@saas Edit Profile - User verify verified account on profile page', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount();
});

test('@saas Edit Profile - User verify unverified account on profile page', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount();
});

test('@saas Edit Profile - User successfully update name & phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number until success
    await editProfilePage.sucessUpdateNameAndPhoneNumber(update_general_information_data);
    // Update / edit name and phone number using old name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(update_to_old_general_information_data); // ambil dari env ?
});

test('@saas Edit Profile - User successfully update name & phone number using current name and phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number using current name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(update_to_old_general_information_data); // ambil dari env ?
});

test('@saas Edit Profile - User edit informasi umum then input empty string/value in the name and nomor telepon field', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Input empty string when edit name and phone number
    await editProfilePage.inputEmptyStringInNameAndPhoneNumberField();
});

test('@saas Edit Profile - User edit informasi umum then input name less than 5 char in the name field and 10 char in the nomor telepon field', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Input less then 5 char in name field and less then 10 char in phone number field
    await editProfilePage.inputLessThanFiveCharInNameAndLessThanTenCharPhoneNumberField();
});

test('@saas Edit Profile - User successfully edit email and login using old email and new email', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerDashboardSaas(register_data);
    // Login using registered email and password
    await loginPage.loginSaasDashboard(register_data); // disamain aja pake login certain user?
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Change unverified to Verified account -> Menunggu step merubah unverified menjadi verified dari wahyu //
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // login using old email and old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(register_data); // disamain aja pake login certain user?
    // login using new email, should be success to login
    await loginPage.loginSaasDashboardUsingNewEmailAndOldPassword(update_email_data, register_data); // disamain aja pake login certain user?
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test('@saas Edit Profile - User edit email using current email', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using current email and verify email success updated
    await editProfileChangeEmailPage.SuccessUpdateEmail(process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using current email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
});

test('@saas Edit Profile - User edit email using registered email', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using current email and assert error message
    await editProfileChangeEmailPage.updateEmailWithRegisteredEmail();
});

test('@saas Edit Profile - User edit email using invalid email', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using invalid email and empty string and assert error message
    await editProfileChangeEmailPage.inputInvalidEmail();
});

test('@saas Edit Profile - User edit email using new email and register using old email and new email', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerDashboardSaas(register_data); // disamain aja pake register new user?
    // Login using registered email and password
    await loginPage.loginSaasDashboard(register_data);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Change unverified to Verified account -> Menunggu step merubah unverified menjadi verified dari wahyu //
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Register using new email, should be failed to register
    await registerPage.registerSaasDashboardUsingNewEmail(update_email_data);
    // Register using old email, should be success to register
    await registerPage.registerSaasDashboardUsingOldEmail(register_data);
});

test('@saas Edit Profile - User successfully edit password and login using old password and new password', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerDashboardSaas(register_data);
    // Login using registered email and password
    await loginPage.loginSaasDashboard(register_data);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.clickUbahPasswordButton();
    // Update new password
    await getChangePasswordPage.successUpdateNewPassword(update_password_data);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldPassword(register_data);
    // login using new password, should be success to login
    await loginPage.loginSaasDashboardUsingNewPassword(register_data, update_password_data);
});

test('@saas Edit Profile - User successfully edit password using current password', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.clickUbahPasswordButton();
    // Update new password using current password
    await getChangePasswordPage.successUpdateNewPassword(process.env.SAAS_DASHBOARD_VERIFIED_USER_PASSWORD);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Verify verified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount();
});

test('@saas Edit Profile - User edit password using invalid password', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.clickUbahPasswordButton();
    // Verify input invalid password
    await editProfilePage.inputInvalidPassword();
});





