const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('View onboarding mission when user is unverified and has no marketplace connection and complete account verification( tags: @melaka-mission @smoke-test-melaka-accounts-parallel @melaka-regression-mission-parallel @melaka-parallel-production )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_MISSION_INCOMPLETE'];
    const password = process.env[env+'_PASSWORD_MISSION_INCOMPLETE'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password)
    // View onboarding mission when user is unverified and has no marketplace connection
    await homePage.validateVerificationMission('incomplete');
    await homePage.validateConnectionMission('all incomplete');
    await homePage.validateUnfinishMission();
    // Validate notification bar verification not displayed on beranda
    await homePage.verifyNotificationBarEmailVerificationNotDisplayed();
});

test('No onboarding misson for existing verified user that has at least 1 marketplace connection ( tags: @melaka-mission @smoke-test-melaka-accounts-parallel @melaka-regression-mission-parallel @melaka-parallel-production )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_MISSION'];
    const password = process.env[env+'_PASSWORD_NO_MISSION'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password)
    // No onboarding misson for existing verified user that has at least 1 marketplace connection
    await homePage.goToHomepage();
    await homePage.validateNoMissionSection();
});

test('Complete account verification mission after change email from existing user ( tags: @melaka-mission @smoke-test-melaka-accounts-parallel @melaka-regression-mission-parallel )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_MISSION_COMPLETE'];
    const username = process.env[env+'_USERNAME_MISSION_COMPLETE'];
    const password = process.env[env+'_PASSWORD_MISSION_COMPLETE'];

    const user1 = {name: username, phone: '', email:email, password:password};
    const user2 = {name:'Mission Change', phone: '', email:'mission_change@mail.com', password:password};

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password)
    await homePage.verifyAvatar(username);
    // Complete account verification mission after change email from existing user
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(user2);
    await editProfilePage.verifyEmailSuccesUpdated(user2);
    await homePage.goToHomepage();
    // -- Re assign to previous email
    await homePage.clickEditProfileMenu();
    await editProfilePage.clickUbahEmailButton();
    await editProfileChangeEmailPage.successUpdateEmail(user1);
    await editProfilePage.verifyEmailSuccesUpdated(user1);
    // Send account verification from onboarding mission
    await homePage.goToHomepage();
    await homePage.validateVerificationMission('incomplete');
    await homePage.validateConnectionMission('complete');
    await homePage.clickSendLinkVerification();
    await homePage.validateSnackbarEmailVerificationSent();
    // Recomplete account verification misson after change email
    await mailtrapPage.verifyEmail(email);
    await loginPage.goToLoginPage();
    await homePage.clickEditProfileMenu();
    await editProfilePage.verifyVerifiedAccount(user1);
    await homePage.goToHomepage();
    // Complete account verification mission
    await homePage.validateVerificationMission('complete');
    await homePage.validateConnectionMission('complete');
    // Close mission after user already completed onboarding mission
    await homePage.validateFinishMission();
    await homePage.closeMission();
    await homePage.validateNoMissionSection();
});

test('Go to marketplace connection from onboarding mission ( tags: @melaka-mission @smoke-test-melaka-accounts-parallel @melaka-regression-mission-parallel @melaka-parallel-production)', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password)
    // Go to marketplace connection from onboarding mission
    await homePage.validateVerificationMission('complete');
    await homePage.validateConnectionMission('incomplete');
    await homePage.validateUnfinishMission();
    await homePage.clickConnectionMarketplaceNow();
    await mpConnectionPage.verifyNoMarketplaceConnected();
});
