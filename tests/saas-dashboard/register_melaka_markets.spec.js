const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

test.describe.configure({ mode: 'parallel' });
// test data
const new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword()}
const new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword()}

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerMMPage = saaSDashboard.getRegisterMelakaMarketPage();
    melakaMarketPage = saaSDashboard.getMelakaMarketPage();
    loginPage = saaSDashboard.getLoginPage();
});

test('User successfully register to Melaka Market with new email as individual ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.fillFormRegistrationWithValidDataAsIndividual();
    await registerMMPage.checkDisclaimerAndClickRegister();
    await registerMMPage.validateSuccessfullyRegistered();
});

test('User successfully register to Melaka Market with new email as legal entity ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.fillFormRegistrationWithValidDataAsLegalEntity();
    await registerMMPage.checkDisclaimerAndClickRegister();
    await registerMMPage.validateSuccessfullyRegistered();
});

test('User register with NIK that has been registered ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.validateFormRegistrationWithExistingNIK();

});

test('User register with NIB that has been registered ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.validateFormRegistrationWithExistingNIB();

});

test('User upload KTP photo with invalid format ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.uploadKTPPhotoWithInvalidFormat();
});

test('User upload NIB photo with invalid format ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.uploadNIBPhotoWithInvalidFormat();
});

test('Validate form registration when input invalid format ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.validateRegisterMelakaMarketFormWithInvalidInput();
});


test('User open "Kebijakan Privasi" from checklist link ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.openKebijakanPrivasiLink();
});

test('User open "Ketentuan Pengguna" from checklist link ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.openKetentuanPenggunaLink();
});

test('User already login to Melaka Omni and wants register to Melaka Market with same email ( tags: @register-melaka-market )', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithSameEmail();
    await registerMMPage.validateRegistereFormUsingSameEmail();
});

test('User already login to Melaka Omni and wants register to Melaka Market with different email ( tags: @register-melaka-market )', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithDifferentEmail();
    await registerMMPage.validateRegistereFormUsingDifferentEmail();
});

test('User not yet login to Melaka Omni and wants register to Melaka Market with registered email in Melaka Omni and continoue to Login( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.fillFormRegistrationWithMelakaOmniEmailAccount();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithDSameEmail();
    await registerMMPage.validateRedirectedToLoginPage();
});

test('User not yet login to Melaka Omni and wants register to Melaka Market with registered email in Melaka Omni but change with different email ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.fillFormRegistrationWithMelakaOmniEmailAccount();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithDifferentEmail();
    await registerMMPage.validateRedirectedToRegisterPage();
});

test('User not yet login chekcout in Melaka Market ( tags: @register-melaka-market )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.checkoutProductOnMelakaMarket();
    await melakaMarketPage.openLoginPageFromMelakaMarketCheckout();
    await loginPage.goToRegisterFromLoginPage();
    await registerMMPage.validateRedirectedToRegisterPage();
});

