const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');
const random_string = require('../../pages/SaaS-Dashboard/EditProfilePage.js');
var new_name = random_string.RandomName();
var new_phone_number = random_string.RandomPhoneNumber();
var new_email = random_string.RandomEmail();
var new_password = random_string.RandomPassword();
const createuser1 = {email:"adi@mail.com", nama:"Adi Wibowo", password:"123derf"};
const edituser1 = {email:"adi@mail.com", nama:"Adi Wibowo", password:"123derf"};


test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    SaasDashboard = new SaaSDashboard(page);
    landingPage = SaaSDashboard.getLandingPage();
    editProfilePage = SaaSDashboard.getEditProfilePage();
    loginPage = SaaSDashboard.getLoginPage();
    editProfileChangeEmailPage = SaaSDashboard.getChangeEmailPage();
    homePage = SaaSDashboard.getHomePage();
});

test('@saas Edit Profile - User verify verified account on profile page', async ({page})=>
{
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.VerifyVerifiedAccount();
});

test('@saas Edit Profile - User verify unverified account on profile page', async ({page})=>
{
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.VerifyUnverifiedAccount();
});

test('@saas Edit Profile - User successfully update name & phone number', async ({page})=>
{
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard(); // butuh data nama dan nomor telepon dari login step (Wahyu)
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Update / edit name and phone number until success
    await editProfilePage.SucessUpdateNameAndPhoneNumber(new_name, new_phone_number);
    // Update / edit name and phone number using old name and phone number
    await editProfilePage.SucessUpdateNameAndPhoneNumber('Verified Account Name', '081281337728'); // nama dan nomor telepon dibalikin ke yg lama biar bisa dipake berulang
});

test('@saas Edit Profile - User successfully update name & phone number using current name and phone number', async ({page})=>
{
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard(); // butuh data nama dan nomor telepon dari login step (Wahyu)
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Update / edit name and phone number using current name and phone number
    await editProfilePage.SucessUpdateNameAndPhoneNumber('Verified Account Name', '081281337728'); // butuh data nama dan nomor telepon dari login step (Wahyu) untuk case ini
});

test('@saas Edit Profile - User edit informasi umum then input empty string/value in the name and nomor telepon field', async ({page})=>
{
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Input empty string when edit name and phone number
    await editProfilePage.InputEmptyStringInNameAndPhoneNumberField();
});

test('@saas Edit Profile - User edit informasi umum then input name less than 5 char in the name field and 10 char in the nomor telepon field', async ({page})=>
{
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Input less then 5 char in name field and less then 10 char in phone number field
    await editProfilePage.InputLessThanFiveCharInNameAndLessThanTenCharPhoneNumberField();
});

test('@saas Edit Profile - User successfully edit email and login using old email and new email', async ({page})=>
{
    // Register
    await registerPage.validRegisterWithoutPhoneNumber(user1); // butuh data email, nama dan nomor telepon dari register step (Wahyu)
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard(email,password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.SuccessUpdateEmail();
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.VerifyEmailSuccesUpdated(new_email);
    // Change unverified to Verified account -> Menunggu step merubah unverified menjadi verified dari wahyu
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // login using old email, should be failed to login
    // login using new email, should be success to login
});

test('@saas Edit Profile - User edit email using current email', async ({page})=>
{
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
    // Register
    await registerPage.validRegisterWithoutPhoneNumber(); // butuh data email, nama dan nomor telepon dari register step (Wahyu)
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.ClickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.SuccessUpdateEmail(new_email);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.VerifyEmailSuccesUpdated(new_email);
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // register using old email, should be failed to register
    // register using new email, should be success to register
});

test('@saas Edit Profile - User successfully edit password', async ({page})=>
{
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.ClickUbahPasswordButton();
    // Update new password
    await getChangePasswordPage.SuccessUpdateNewPassword(new_password);
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // login using old password, should be failed to login //
    // login using new password, should be success to login //
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.ClickUbahPasswordButton();
    // Update password to old password
    await getChangePasswordPage.SuccessUpdateNewPassword(old_password);
    // Click logout button
    await editProfilePage.ClickLogoutButton();
    // login using old password, should be success to login //
    // Steps login using old password //
});

test('@saas Edit Profile - User successfully edit password using current password', async ({page})=>
{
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
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.ClickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.ClickUbahPasswordButton();
    // Verify input invalid password
    await editProfilePage.InputInvalidPassword();
});





