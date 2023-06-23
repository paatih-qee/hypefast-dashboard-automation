const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')
var env = process.env.ENV;

// test data
const verified_account_data = {name:process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_NAME'], phone:'+6281281337720', email:process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL']};
const unverified_account_data = {name:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_NAME'], phone:'+6281281337728', email:process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL']};
test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    registerPage = saasDashboard.getRegisterPage();
    mailtrapPage = saasDashboard.getMailtrapPage();
});

test('Edit Profile - User verify verified account on profile page ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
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

test('Edit Profile - User verify unverified account on profile page ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-regression-serial)', async ({page})=>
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

test('Edit Profile - User successfully update new name & phone number ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-regression-serial @melaka-smoke-test-serial-onb)', async ({page})=>
{
    // Test data
    update_general_information_data_1 = {name:randomizer.RandomName(), phone:randomizer.RandomPhoneNumber()};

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

test('Edit Profile - User successfully update new name & empty phone number ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Test data
    update_general_information_data_2 = {name:randomizer.RandomName(), phone:''};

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

test('Edit Profile - User successfully update name & phone number using current name and phone number ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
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

test('Edit Profile - User edit informasi umum then input empty string/value in the name and nomor telepon field ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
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

test('Edit Profile - User edit informasi umum then input name less than 5 char in the name field and 10 char in the nomor telepon field ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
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

test('Edit Profile - User successfully edit email and login using old email and new email ( tags:@flacky-test-only @melaka-edit-profile @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-parallel @melaka-regression-edit-profile-parallel)', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile page
    await editProfilePage.clickLogoutButton();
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
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // login using old email and old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(new_user1);
    // login using new email, should be success to login
    await loginPage.loginWithCertainAccountToSaaSDashboard(await update_email_data.email, await new_user1.password);
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test.skip('Edit Profile - User successfully edit email with input password and login using old email and new email ( tags: @melaka-edit-profile @melaka-parallel )', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmailWithInputPassword(update_email_data, new_user1);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // login using old email and old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(new_user1);
    // login using new email, should be success to login
    await loginPage.loginWithCertainAccountToSaaSDashboard(await update_email_data.email, await new_user1.password);
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test('Edit Profile - User edit email using current email ( tags:@flacky-test-only @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using current email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(unverified_account_data);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(unverified_account_data);
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(unverified_account_data);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using verified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test('Edit Profile - User edit email using registered email ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using current email and assert error message
    await editProfileChangeEmailPage.updateEmailWithRegisteredEmail();
});

test('Edit Profile - User edit email using invalid email ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using invalid email and empty string and assert error message
    await editProfileChangeEmailPage.inputInvalidEmail();
});

test('Edit Profile - User edit email using new email and register using old email and new email ( tags: @melaka-edit-profile @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-parallel @melaka-regression-edit-profile-parallel)', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile page
    await editProfilePage.clickLogoutButton();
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
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // Click text link register from login page
    await loginPage.goToRegisterFromLoginPage();
    // Register using new email, should be failed to register
    await registerPage.registerSaasDashboardUsingNewEmail(update_email_data);
    // Register using old email, should be success to register
    await registerPage.registerNewUserToSAASDashboard(new_user1);
});

test('Edit Profile - User successfully edit password and login using old password and new password ( tags:@flacky-test-only @melaka-edit-profile @melaka-onb-production @melaka-parallel  @melaka-regression-edit-profile-parallel @smoke-test-melaka-accounts-parallel)', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_password_data = {password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Click ubah password button
    await editProfilePage.clickUbahPasswordButton();
    // Update new password
    await editProfileChangePasswordPage.successUpdateNewPassword(await update_password_data.password);
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // Login using old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldPassword(new_user1);
    // login using new password, should be success to login
    await loginPage.loginSaasDashboardUsingNewPassword(new_user1, update_password_data);
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test('Edit Profile - User successfully edit password using current password ( tags:@flacky-test-only @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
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
    await editProfileChangePasswordPage.successUpdateNewPassword(process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_PASSWORD']);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(verified_account_data);
});

test('Edit Profile - User edit password using invalid password ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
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
    await editProfileChangePasswordPage.inputInvalidPassword();
});

test('Edit Profile - Change status account from unverified to verified after register account ( tags:@flacky-test-only @melaka-edit-profile @melaka-parallel @smoke-test-melaka-accounts-parallel)', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user1.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user1);
});

test('Edit Profile - Change status account from unverified to verified from edit profile page bar link verification ( tags: @melaka-edit-profile @melaka-parallel )', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Change unverified to verified account
    await editProfilePage.clickSendLinkVerificationNotificationBar();
    // Verify email on mailtrap
    await mailtrapPage.verifyGetTwoInbox(await new_user1.email);
});

test('Edit Profile - Verify register with empty phone number ( tags: @melaka-edit-profile @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-parallel )', async ({page})=>
{
    // Test data
    new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user2);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click logout button from avatar
    await homePage.clickKeluarMenu();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user2.email, await new_user2.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user2);
});

test.skip('Edit Profile - Verify expired verification link ( tags: @melaka-edit-profile @melaka-parallel )', async ({page})=>
{
    // Need to split become two testcase and separate job
    //Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Change unverified to verified account
    await editProfilePage.VerifyExpiredEmailVerivication();
    // Verify email on mailtrap
    await mailtrapePage.verifyEmail(new_user1);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
});

test('Edit Profile - Logout from edit profile page ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // Verify success logout
    await loginPage.verifySucessLogout();
});

test('Edit Profile - Logout from avatar ( tags:@flacky-test-only @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial )', async ({page})=>
{
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickKeluarMenu();
    // Verify success logout
    await loginPage.verifySucessLogout();
});

test('Edit Profile - Register new account and change email then open old email verification ( tags: @melaka-edit-profile @melaka-parallel )', async ({page})=>
{
    //Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button edit profile page
    await editProfilePage.clickLogoutButton();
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
    // Verify old email on mailtrap
    await mailtrapPage.verifyEmail(await new_user1.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(new_user1);
    // Verify old email on mailtrap
    await mailtrapPage.verifyNewEmail(await update_email_data.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using new email
    await loginPage.loginWithCertainAccountToSaaSDashboard(await update_email_data.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccountAfterChangeEmail(update_email_data, new_user1);
});
