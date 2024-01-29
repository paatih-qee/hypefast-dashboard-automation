const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas')
let saasDashboard, landingPage,registerPage, editProfilePage,loginPage, editProfileChangeEmailPage,editProfileChangePasswordPage, homePage, mailtrapPage, buatAkunTambahanPage, activityLogPage, accountActivationPage, businessInfoPage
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
    buatAkunTambahanPage = saasDashboard.getBuatAkunTambahanPage();
    activityLogPage = saasDashboard.getActivityLogPage();
    accountActivationPage = saasDashboard.getAccountActivationPage();
    businessInfoPage = saasDashboard.getBusinessInformationPage();
});

test('Edit Profile - User verify verified account on profile page ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify verified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(verified_account_data);
});

test('Edit Profile - User verify unverified account on profile page ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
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
    var update_general_information_data_1 = {name:randomizer.RandomName(), phone:randomizer.RandomPhoneNumber()};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number until success
    await editProfilePage.sucessUpdateNameAndPhoneNumber(update_general_information_data_1);
    // Update / edit name and phone number using old name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(verified_account_data);
});

test('Edit Profile - User can not input empty phone number ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial )', async ({page})=>
{
    // Test data
    var update_general_information_data_2 = {name:randomizer.RandomName(), phone:''};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Validate user can not input empty phone number
    await editProfilePage.validateCanNotInputEmptyPhoneNumber();
});

test('Edit Profile - User successfully update name & phone number using current name and phone number ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Update / edit name and phone number using current name and phone number
    await editProfilePage.sucessUpdateNameAndPhoneNumber(verified_account_data);
});

test('Edit Profile - User edit informasi umum then input empty string/value in the name and nomor telepon field ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Input empty string when edit name and phone number
    await editProfilePage.inputEmptyStringInNameAndPhoneNumberField();
});

test('Edit Profile - User edit informasi umum then input name less than 5 char in the name field and 10 char in the nomor telepon field ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Input less then 5 char in name field and less then 10 char in phone number field
    await editProfilePage.inputLessThanFiveCharInNameAndLessThanTenCharPhoneNumberField();
});

test('Edit Profile - User successfully edit email and login using old email and new email ( tags: @melaka-edit-profile @melaka-onb-production @melaka-parallel @melaka-regression-edit-profile-parallel)', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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

test('Adjusment - Edit Profile - User successfully edit email and login using old email and new email ( tags: )', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    var update_email_data = {email:randomizer.RandomEmail()}
    const productType = ["Aksesoris Perhiasan", "Aksesoris Pakaian", "Bayi & Persalinan"];
    const sellingChannels = ["Blibli"];

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerAsOnlineSeller(new_user1);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    const newTab = await mailtrapPage.verifyEmail(await new_user1.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "101 - 500 Order/bulan");
    await businessInfoPage.fillSellingChannels(newTab, sellingChannels);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.newSuccessUpdateEmail(update_email_data);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // login using old email and old password, should be failed to login
    await loginPage.loginSaasDashboardUsingOldEmailAndOldPassword(new_user1);
    // login using new email, should be success to login
    await loginPage.loginWithCertainAccountToSaaSDashboard(await update_email_data.email, await new_user1.password);
    // Verify success login and redirect to account activation page
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
});

test.skip('Edit Profile - User successfully edit email with input password and login using old email and new email ( tags: @melaka-edit-profile @melaka-parallel )', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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

test('Edit Profile - User edit email using current email ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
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

test('Adjustment - Edit Profile - User edit email using current email ( tags: )', async ({page})=>
{
    var account = {email: "parent.account1@sdet.com", password: "Testingdev123!"}
    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using current email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(account.email);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(account.email);
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(account.email);
    // Click logout button
    await editProfilePage.clickLogoutButton();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify success login and redirect to home page
    await homePage.verifySuccessLogin();
});

test('Edit Profile - User edit email using registered email ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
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
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using invalid email and empty string and assert error message
    await editProfileChangeEmailPage.inputInvalidEmail();
});

test('Edit Profile - User edit email using new email and register using old email and new email ( tags: @melaka-edit-profile @melaka-parallel @melaka-regression-edit-profile-parallel)', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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

test('Adjusment - Edit Profile - User edit email using new email and register using old email and new email ( tags: )', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}
    const productType = ["Aksesoris Perhiasan", "Aksesoris Pakaian", "Bayi & Persalinan"];
    const sellingChannels = ["Blibli"];

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerAsOnlineSeller(new_user1);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    const newTab = await mailtrapPage.verifyEmail(await new_user1.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "101 - 500 Order/bulan");
    await businessInfoPage.fillSellingChannels(newTab, sellingChannels);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickKeluarMenu();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user1);
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.newSuccessUpdateEmail(update_email_data);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // Click text link register from login page
    await loginPage.goToRegisterFromLoginPage();
    // Register using new email, should be failed to register
    await registerPage.newRegisterSaasDashboardUsingNewEmail(update_email_data);
    // Register using old email, should be success to register
    await registerPage.registerAsTokoRetail(new_user1);
});

test('Edit Profile - User successfully edit password and login using old password and new password ( tags: @melaka-edit-profile @melaka-onb-production @melaka-parallel  @melaka-regression-edit-profile-parallel @smoke-test-melaka-accounts-parallel)', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_password_data = {password:randomizer.RandomPassword()}

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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

test('Edit Profile - User successfully edit password using current password ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial)', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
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
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah password button
    await editProfilePage.clickUbahPasswordButton();
    // Verify input invalid password
    await editProfileChangePasswordPage.inputInvalidPassword();
});

test('Edit Profile - Change status account from unverified to verified after register account ( tags: @melaka-edit-profile @melaka-parallel @smoke-test-melaka-accounts-parallel)', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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
    var new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user2);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button from edit profile
    await editProfilePage.clickLogoutButton();
    // Verify success logout
    await loginPage.verifySucessLogout();
});

test('Edit Profile - Logout from avatar ( tags: @melaka-edit-profile @melaka-serial @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-serial )', async ({page})=>
{
    // Go to login page
    await loginPage.goToLoginPage();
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
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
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

test('Parent Account - Validate Pengaturan Akun Tambahan empty state page ( tags: @multiple-users-list @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) =>{
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11309/When parent account has no sub-account, when user access akun tambahan tab, validate user will see empty state.txt
        - testcase/melaka/multiple-accounts/SAAS-11309/When parent account has no sub-account, when user access akun tambahan tab, validate available user counter is 0.txt
    */

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    // Validate akun tambahan page for empty state
    await editProfilePage.validateAkunTambahanTabEmptyState();
});

test('Parent Account - Validate unverified account go to sub account management empty state page ( tags: @multiple-users-list @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) =>{
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11309/When user login with unverified account, validate user will see empty state and button to add sub account is disabled.txt
    */

    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    // Validate akun tambahan page for unverified account
    await editProfilePage.validateAkunTambahanUnverifiedTab();

});

test('Parent Account - Validate sub account management have account page ( tags: @multiple-users-list @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have 1 sub account, validate page having sub account.txt
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account with less than 5, when user access Akun Tambahan tab, validate user see Tambah Akun button.txt
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account, when user access Akun Tambahan tab, validate user see Lihat Log Aktivitas button.txt
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account, when user access Akun Tambahan tab, validate counter of sub account value is correct
    */

    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    // Validate akun tambahan page when have account data
    await editProfilePage.validateAkunTambahanNoEmptyState();

});

// need account that has empty state log activity
test.skip('Parent account - Go to buat akun tambahan form page & log activity page from pengaturan akun empty state ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11309/User in akun tambahan tab, when user click Buat Akun Tambahan, validate user go to Buat Tambahan Akun page.txt
        - testcase/melaka/multiple-accounts/SAAS-11309/User in akun tambahan tab, when user click Lihat Log Aktivitas, validate user go to Log Aktivas.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/Parent account has no sub account, when user access Akun Tambahan tab and click Tambah Akun button, validate user go to Buat Akun Tambahan page.txt
    */
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    // Validate akun tambahan page when have no account data
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanTabEmptyState();
    // Click Buat Akun Tambahan button
    await editProfilePage.clickBuatAkunTambahan();
    // Validate buat akun tambahan form page
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Back to Pengaturan Akun tab
    await buatAkunTambahanPage.clickPengaturanAkunBreadcrumbs();
    // Click Log Activity button
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.clickLihatLogAktivitas();
    // Validate Log Activity empty state page
    await activityLogPage.validateLogActivityEmptyState();

});

test('Parent account - Go to buat akun tambahan form page & log activity page from pengaturan akun when having sub account ( tags: @multiple-users-list @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account, when user access Akun Tambahan tab and click Tambah Akun button, validate user redirect to Buat Akun Tambahan page.txt
        - testcase/melaka/multiple-accounts/SAAS-11309/Parent account have sub account, when user access Akun Tambahan tab and click Lihat Log Aktivitas button, validate user go to Log Aktivitas button.txt
        - testcase/melaka/multiple-accounts/SAAS-11314/Parent account has < 5 sub account, when user access Akun Tambahan tab and click Tambah Akun button, validate user go to Buat Akun Tambahan page.txt
    */
    const account = {email:'parent.account2@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    // Validate akun tambahan page when have account data
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Click Buat Akun Tambahan button
    await editProfilePage.clickTambahAkun();
    // Validate buat akun tambahan form page
    await buatAkunTambahanPage.validateBuatAkunTambahanForm();
    await buatAkunTambahanPage.validateHakAksesCheckboxes();
    // Back to Pengaturan Akun tab
    await buatAkunTambahanPage.clickPengaturanAkunBreadcrumbs();
    // Click Log Activity button
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.clickLihatLogAktivitas();
    // Validate Log Activity page
    await activityLogPage.validateLogActivityPage();
});

test('Parent account - Validate parent account have sub accounts with status Aktif, Menunggu Konfirmasi, and Undangan Kadaluarsa ( tags: @multiple-users-list @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account that not have verified, validate user see sub account status is Menunggu Konfirmasi.txt
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account that have verified and set password, validate user see sub account status is Aktif.txt
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have sub account that not have verified and invitation is expired, validate user see sub account status is Undangan Kadaluarsa.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account have sub account with status Aktif, when user click Pilih button on sub account, validate option with Ubah Pengaturan and Hapus.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account have sub account with status Menunggu Konfirmasi, when user click Pilih button on sub account, validate option with Kirim Ulang Undangan and Hapus.txt
        - testcase/melaka/multiple-accounts/SAAS-11320/Parent account have sub account with status Undangan Kadaluarsa, when user click Pilih button on sub account, validate option with Kirim Ulang Undangan and Hapus.txt
        - testcase/melaka/multiple-accounts/SAAS-11322/Validate sub account status is changed to Menunggu Konfirmasi, when parent account resend email invitation for sub account with status Undangan Kadaluarsa.txt
    */
    const account = {email:'parent.account1@sdet.com', password:'Testingdev123!'};
    const subAccountWithAktifStatus = {email: 'sub.account1a@sdet.com', index: 0};
    const subAccountWithMenungguKonfirmasiStatus = {email: 'waitconfirm@sdet.com', index: 1};
    const subAccountWithUndanganKadaluarsaStatus = {email: 'invitation.expired@sdet.com', index: 4};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateHaveFiveSubAccounts();
    // Validate sub account with status Aktif
    await editProfilePage.validateStatusAkunIsAktif(subAccountWithAktifStatus.index);
    // Validate sub account with status Menunggu Konfirmasi
    await editProfilePage.validateStatusAkunIsUndanganKadaluarsa(subAccountWithMenungguKonfirmasiStatus.index);
    await editProfilePage.clickKirimUlangUndangan(subAccountWithMenungguKonfirmasiStatus.index);
    await editProfilePage.validateStatusAkunIsMenungguKonfirmasi(subAccountWithMenungguKonfirmasiStatus.index);
    // Validate sub account with status Undangan Kadaluarsa
    await editProfilePage.validateStatusAkunIsUndanganKadaluarsa(subAccountWithUndanganKadaluarsaStatus.index);

});

test('Parent account - Validate Pengaturan Akun tab when having 5 sub accounts ( tags: @multiple-users-list @sub-account-management @nightly-sub-account-management-parallel @smoke-test-sub-account-management-parallel )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account have 5 sub accounts, validate Tambah Akun button will be disabled.txt
        - testcase/melaka/multiple-accounts/SAAS-11310/Parent account has 5 sub account, when user access Akun Tambahan tab, validate Tambah Akun button is disabled
    */
    const account = {email:'parent.account1@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    // Validate when having 5 sub accounts
    await editProfilePage.validateHaveFiveSubAccounts();

});

test('Parent Account - User resend email for sub account with status Undangan Kedaluwarsa, validate status changed to Menunggu Konfirmasi ( tags: )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11322/Validate sub account status is changed to Menunggu Konfirmasi, when parent account resend email invitation for sub account with status Undangan Kadaluarsa.txt
    */
    const account = {email:'parent.account1@sdet.com', password:'Testingdev123!'};
    const subaccount = {email:'waitconfirm@sdet.com', name:'Account for menunggu konfirmasi', index:1};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.clickEditProfileMenu();
    // Click akun tambahan tab
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateHaveFiveSubAccounts();
    // Validate sub account with status Undangan Kedaluwarsa
    await editProfilePage.validateStatusAkunIsUndanganKadaluarsa(subaccount.index);
    await editProfilePage.clickKirimUlangUndangan(subaccount.index);
    // Validate status account is changed to Menunggu Konfirmasi
    await editProfilePage.validateStatusAkunIsMenungguKonfirmasi(subaccount.index);
});

test('Edit Profile - User edit email until verified ( tags: )', async({page}) => {

    var new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    var update_email_data = {email:randomizer.RandomEmail()}
    const productType = ["Pakaian Pria", "Peralatan Rumah Tangga"];
    
    // Register until verified
    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailtrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'distributor');
    await businessInfoPage.fillAddressField(newTab, "Jalan Distributor 1");
    await businessInfoPage.fillProvince(newTab, "DKI JAKARTA");
    await businessInfoPage.fillCity(newTab, "KOTA JAKARTA TIMUR");
    await businessInfoPage.fillPostalCode(newTab, "13890");
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "501 - 2500 Order/bulan");
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
    await businessInfoPage.closePage(newTab);
    // Back to 1st tab
    await loginPage.goToLoginPage();
    // Change email
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.newSuccessUpdateEmail(update_email_data);
    // Redirect to Account Activation Page
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    // Verify email
    await mailtrapPage.verifyEmail(await new_user3.email);
    // Verify redirect to Main Dashboard
    await homePage.verifySuccessLogin();
});