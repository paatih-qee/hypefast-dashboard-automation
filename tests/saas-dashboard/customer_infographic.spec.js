const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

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
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    customerInfographicPage = saasDashboard.getCustomerInfographicPage();
});

test.skip('Customer Infographic - Login using verified Melaka account and change email using new account (unverified) then access Demography Overview menu ( tags: @melaka-edit-profile @melaka-serial )', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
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
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographiceMenu();
    // Verify customer infografic overview page
    await customerInfographicPage.verifyCustomerInfographicPageWhenNoMarketplaceConnection();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Verify Customer Infography page cant access by unverified account
    await homePage.customerInfographicMenuHidden();
});

test.skip('Customer Infographic - User not login and directly access to the customer infographic menu url ( tags: @melaka-edit-profile @melaka-serial )', async ({page})=>
{
    // Go to Melaka landing page
    await landingPage.goToLandingpage();
    // Hit direct url customer infographic page
    await customerInfographicPage.hitDirectUrlCustomerInfographic();
});

test.skip('Customer Infographic - Login with User that already connected to marketplace but have no customer infographic data ( tags: @melaka-edit-profile @melaka-serial )', async ({page})=>
{
    // Test data
    account = {email:'', password:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographiceMenu();
    // Verify customer infografic overview page
    await customerInfographicPage.verifyAllsectionNoOrderData();
});
