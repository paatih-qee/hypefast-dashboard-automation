const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')

// test data
const new_user1 = {name:randomizer.RandomName, email:randomizer.RandomEmail, phone:randomizer.RandomPhoneNumber, password:randomizer.RandomPassword}
const new_user2 = {name:randomizer.RandomName, email:randomizer.RandomEmail, phone:'', password:randomizer.RandomPassword}
const update_email_data = randomizer.RandomEmail();
const update_password_data = {new_password:randomizer.RandomPassword(), }
const update_general_information_data_1 = {name:randomizer.RandomName(), phone:randomizer.RandomPhoneNumber()};
const update_general_information_data_2 = {name:randomizer.RandomName(), phone:''};
const verified_account_data = {name:'Verified Account Name', phone:'081281337720', email:'verified@mail.com'};
const unverified_account_data = {name:'Unverified Account Name', phone:'081281337728', email:'unverified@mail.com'};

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

test.skip('@saas Edit Profile - User verify verified account on profile page', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(verified_account_data);
});

test.skip('@saas Edit Profile - User verify unverified account on profile page', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using unverified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(unverified_account_data);
});

test.skip('@saas Edit Profile - User successfully update name & phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number until success
    await editProfilePage.sucessUpdateNameAndPhoneNumber(update_general_information_data_1);
    // Update / edit name and phone number using old name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(verified_account_data);
});

test.skip('@saas Edit Profile - User successfully update new name & empty phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number until success
    await editProfilePage.sucessUpdateNameAndPhoneNumber(update_general_information_data_2);
    // Update / edit name and phone number using old name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(verified_account_data);
});

test.skip('@saas Edit Profile - User successfully update name & phone number using current name and phone number', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number using current name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(verified_account_data);
});

test.skip('@saas Edit Profile - User edit informasi umum then input empty string/value in the name and nomor telepon field', async ({page})=>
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

test.skip('@saas Edit Profile - User edit informasi umum then input name less than 5 char in the name field and 10 char in the nomor telepon field', async ({page})=>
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

test.skip('@saas Edit Profile - User successfully edit email and login using old email and new email', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // login using old email and old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(new_user1);
    // login using new email, should be success to login
    await loginPage.loginWithCertainAccountToSaaSDashboard(await update_email_data, await new_user1.password);
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test.skip('@saas Edit Profile - User edit email using current email', async ({page})=>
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
    await editProfileChangeEmailPage.SuccessUpdateEmail(verified_account_data.email);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(verified_account_data.email);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using current email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
});

test.skip('@saas Edit Profile - User edit email using registered email', async ({page})=>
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

test.skip('@saas Edit Profile - User edit email using invalid email', async ({page})=>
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

test.skip('@saas Edit Profile - User edit email using new email and register using old email and new email', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Register using new email, should be failed to register
    await registerPage.registerSaasDashboardUsingNewEmail(update_email_data);
    // Register using old email, should be success to register
    await registerPage.registerNewUserToSAASDashboard(new_user1);
});

test.skip('@saas Edit Profile - User successfully edit password and login using old password and new password', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.clickUbahPasswordButton();
    // Update new password
    await getChangePasswordPage.successUpdateNewPassword(update_password_data);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldPassword(new_user1);
    // login using new password, should be success to login
    await loginPage.loginSaasDashboardUsingNewPassword(new_user1, update_password_data);
});

test.skip('@saas Edit Profile - User successfully edit password using current password', async ({page})=>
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

test.skip('@saas Edit Profile - User edit password using invalid password', async ({page})=>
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

test.skip('@saas Edit Profile - Change status account from unverified to verified on edit profile page', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Change unverified to verified account
    await editProfilePage.clickSendLinkVerificationNotificationBar();
    // Verify email on mailtrap
    await mailtrapePage.verifyEmail(new_user1);
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user1);
});

// duplicated
// test.skip('@saas Edit Profile - Change status account from unverified to verified on edit profile page', async ({page})=>
// {
//     // Go to register page from landing page
//     await landingPage.goToLandingpage();
//     await landingPage.goToRegisterPage();
//     // Register using new data
//     await registerPage.registerNewUserToSAASDashboard(new_user1);
//     // Login using registered email and password
//     await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
//     // Click edit profile menu from akunku menu (avatar)
//     await homePage.clickEditProfileMenu();
//     // Verify unverified icon email on edit profile page
//     await editProfilePage.verifyUnverifiedAccount(new_user1);
//     // Change unverified to verified account
//     await editProfilePage.clickSendLinkVerificationNotificationBar();
//     // Verify email on mailtrap
//     await mailtrapePage.verifyEmail(new_user1);
//     // Verify unverified icon email on edit profile page
//     await editProfilePage.verifyVerifiedAccount(new_user1);
// });

test.skip('@saas Edit Profile - Verify register with empty phone number', async ({page})=>
{
    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user2);
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user2.email, await new_user2.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user2);
});
