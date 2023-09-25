const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage, editProfilePage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage,
mailtrapPage, mpConnectionPage, editProfileChangeEmailPage, env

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
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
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
    await homePage.validateCatalogMission('all incomplete')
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

    test.slow();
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
    await homePage.validateCatalogMission('complete')
    await homePage.clickSendLinkVerification();
    await homePage.validateSnackbarEmailVerificationSent();
    // Recomplete account verification misson after change email
    await mailtrapPage.verifyEmail(email);
    await loginPage.goToLoginPage();
    // Handle notification when opening to Edit Profile, from Register page
    await homePage.checkNotificationReminder();
    await homePage.clickEditProfileMenu();
    await editProfilePage.verifyVerifiedAccount(user1);
    await homePage.goToHomepage();
    // Complete account verification mission
    await homePage.validateVerificationMission('complete');
    await homePage.validateConnectionMission('complete');
    await homePage.validateCatalogMission('complete')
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

test('Go to melaka promotion catalog from onboarding mission ( tags: @melaka-mission @smoke-test-melaka-accounts-parallel @melaka-regression-mission-parallel @melaka-parallel-production)', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_CATALOG'];
    const password = process.env[env+'_PASSWORD_NO_CATALOG'];
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:''}
    const product = {product_name:'Kompor', product_variant:'Kompor', product_sku:'', product_price:'', quantity:'1'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password)
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    await melakaCatalogPromotionPage.deleteAllcatalog();
    // Go to home page
    await homePage.goToHomepage();
    // Go to marketplace connection from onboarding mission
    await homePage.validateVerificationMission('complete');
    await homePage.validateConnectionMission('complete');
    await homePage.validateCatalogMission('incomplete')
    await homePage.validateUnfinishMission();
    await homePage.clickCreateCatalogNow();
    await melakaCatalogPromotionPage.validateEmptyStateOnCatalogList();
    // Create catalog
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    await homePage.goToHomepage();
    await homePage.validateCatalogMission('complete')
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});
