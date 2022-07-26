const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');
const random_string = require('../../pages/SaaS-Dashboard/EditProfilePage.js');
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
    await homePage.ClickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.VerifyVerifiedAccount();
});

test('@saas Edit Profile - User verify unverified account on profile page', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.VerifyUnverifiedAccount();
});

test('@saas Edit Profile - User successfully update name & phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Update / edit name and phone number until success
    await editProfilePage.SucessUpdateNameAndPhoneNumber(update_general_information_data);
    // Update / edit name and phone number using old name and phone number
    await editProfilePage.SucessUpdateNameAndPhoneNumber(update_to_old_general_information_data);
});

test('@saas Edit Profile - User successfully update name & phone number using current name and phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Update / edit name and phone number using current name and phone number
    await editProfilePage.SucessUpdateNameAndPhoneNumber(update_to_old_general_information_data);
});

test('@saas Edit Profile - User edit informasi umum then input empty string/value in the name and nomor telepon field', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Input empty string when edit name and phone number
    await editProfilePage.InputEmptyStringInNameAndPhoneNumberField();
});

test('@saas Edit Profile - User edit informasi umum then input name less than 5 char in the name field and 10 char in the nomor telepon field', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Input less then 5 char in name field and less then 10 char in phone number field
    await editProfilePage.InputLessThanFiveCharInNameAndLessThanTenCharPhoneNumberField();
});

test('@saas Edit Profile - User successfully edit email and login using old email and new email', async ({page})=>
{   
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.RegisterDashboardSaas(register_data);
    // Login using registered email and password
    await loginPage.LoginSaasDashboard(register_data);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.SuccessUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.VerifyEmailSuccesUpdated(update_email_data);
    // Change unverified to Verified account -> Menunggu step merubah unverified menjadi verified dari wahyu //
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // login using old email and old password, should be failed to login
    await loginPage.LoginSaasDashboardUsingOldEmailAndOldPassword(register_data);
    // login using new email, should be success to login
    await loginPage.LoginSaasDashboardUsingNewEmailAndOldPassword(update_email_data, register_data);
    // Verify success login and redirect to home page
    await homePage.VerifySuccessLogin();
});

test('@saas Edit Profile - User edit email using current email', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using current email and verify email success updated
    await editProfileChangeEmailPage.SuccessUpdateEmail(process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    // Verify email success updated on profile page
    await editProfilePage.VerifyEmailSuccesUpdated(process.env.SAAS_DASHBOARD_VERIFIED_USER_EMAIL);
    // Click logout button
    await editProfilePage.ClickLogoutButton();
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
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using current email and assert error message
    await editProfileChangeEmailPage.UpdateEmailWithRegisteredEmail();
});

test('@saas Edit Profile - User edit email using invalid email', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using invalid email and empty string and assert error message
    await editProfileChangeEmailPage.InputInvalidEmail();
});

test('@saas Edit Profile - User edit email using new email and register using old email and new email', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.RegisterDashboardSaas(register_data);
    // Login using registered email and password
    await loginPage.LoginSaasDashboard(register_data);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.SuccessUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.VerifyEmailSuccesUpdated(update_email_data);
    // Change unverified to Verified account -> Menunggu step merubah unverified menjadi verified dari wahyu //
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // Register using new email, should be failed to register
    await registerPage.RegisterSaasDashboardUsingNewEmail(update_email_data);
    // Register using old email, should be success to register
    await registerPage.RegisterSaasDashboardUsingOldEmail(register_data);
});

test('@saas Edit Profile - User successfully edit password and login using old password and new password', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.RegisterDashboardSaas(register_data);
    // Login using registered email and password
    await loginPage.LoginSaasDashboard(register_data);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.ClickUbahPasswordButton();
    // Update new password
    await getChangePasswordPage.SuccessUpdateNewPassword(update_password_data);
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // Login using old password, should be failed to login
    await loginPage.LoginSaasDashboardUsingOldPassword(register_data);
    // login using new password, should be success to login
    await loginPage.LoginSaasDashboardUsingNewPassword(register_data, update_password_data);
});

test('@saas Edit Profile - User successfully edit password using current password', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.ClickUbahPasswordButton();
    // Update new password using current password
    await getChangePasswordPage.SuccessUpdateNewPassword(process.env.SAAS_DASHBOARD_VERIFIED_USER_PASSWORD);
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Verify verified icon email on edit profile page
    await editProfilePage.VerifyVerifiedAccount();
});

test('@saas Edit Profile - User edit password using invalid password', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.ClickUbahPasswordButton();
    // Verify input invalid password
    await editProfilePage.InputInvalidPassword();
});





