const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const env = process.env.ENV;

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerMMPage = saaSDashboard.getRegisterMelakaMarketPage();
    melakaMarketPage = saaSDashboard.getMelakaMarketPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
});

test('User successfully register to Melaka Market with new email as individual ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel)', async ({page})=>
{
    const user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:randomizer.RandomNIK(), address_ktp:'Jalan Testing'}

    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.fillFormRegistrationWithValidDataAsIndividual(user);
    await registerMMPage.checkDisclaimerAndClickRegister();
    await registerMMPage.validateSuccessfullyRegistered();
    // goto melaka market
});

test('User successfully register to Melaka Market with new email as legal entity ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel)', async ({page})=>
{
    const user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:randomizer.RandomNIK(), nib_number:randomizer.RandomNIB(), address_nib:'Jalan Testing', role:'Manager'}

    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.fillFormRegistrationWithValidDataAsLegalEntity(user);
    await registerMMPage.checkDisclaimerAndClickRegister();
    await registerMMPage.validateSuccessfullyRegistered();
    // goto melaka market
});

test('User register with NIK that has been registered ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    var user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:'', address_ktp:'Jalan Testing'}

    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.validateFormRegistrationWithExistingNIK(user);

});

test('User register with NIB that has been registered ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    var user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:randomizer.RandomNIK(), nib_number:'', address_nib:'Jalan Testing', role:'Manager'}

    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.validateFormRegistrationWithExistingNIB(user);
});

test('User upload KTP photo with invalid format ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.uploadKTPPhotoWithInvalidFormat();
});

test('User upload NIB photo with invalid format ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.uploadNIBPhotoWithInvalidFormat();
});

test('Validate form registration when input invalid format ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.validateRegisterMelakaMarketFormWithInvalidInput();
});

test('User open "Kebijakan Privasi" Melaka Market from checklist link ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.openKebijakanPrivasiLinkMelakaMarket();
});

test('User open "Ketentuan Pengguna" Melaka Market from checklist link ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.openKetentuanPenggunaLinkMelakaMarket();
});

test('User already login to Melaka Omni and wants register to Melaka Market with same email ( tags: @ex-register-melaka-market )', async ({page})=>
{
    const email = process.env[env+'_RESELLER_EMAIL'];
    const password = process.env[env+'_RESELLER_PASSWORD'];
    var user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:'', address_ktp:'Jalan Testing'}


    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.clickEditProfileMenu();
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.validateRegistereFormUsingSameEmail(email);
    await registerMMPage.fillFormRegistrationWithValidDataWithExistingEmail(user);
    await registerMMPage.checkDisclaimerAndClickRegister();
    await registerMMPage.validateEmailConfirmationPage();

});

test('User already login to Melaka Omni and wants register to Melaka Market with different email ( tags: @ex-register-melaka-market )', async ({page})=>
{
    const email = process.env[env+'_RESELLER_EMAIL'];
    const password = process.env[env+'_RESELLER_PASSWORD'];
    var user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:'', address_ktp:'Jalan Testing'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.clickEditProfileMenu();
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.validateRegistereFormUsingSameEmail(email);
    await registerMMPage.fillFormRegistrationWithValidDataWithExistingEmail(user);
    await registerMMPage.checkDisclaimerAndClickRegister();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithDifferentEmail();
    await registerMMPage.validateRegistereFormUsingDifferentEmail();
});

test('User not yet login to Melaka Omni and wants register to Melaka Market with registered email in Melaka Omni and continue to Login( tags: @ex-register-melaka-market )', async ({page})=>
{
    const email = process.env[env+'_RESELLER_EMAIL'];
    const password = process.env[env+'_RESELLER_PASSWORD'];
    var user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:'', address_ktp:'Jalan Testing'}

    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.fillFormRegistrationWithMelakaOmniEmailAccount();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithDSameEmail();
    await registerMMPage.validateRedirectedToLoginPage();
});

test('User not yet login to Melaka Omni and wants register to Melaka Market with registered email in Melaka Omni but change with different email ( tags: @ex-register-melaka-market )', async ({page})=>
{
    const email = process.env[env+'_RESELLER_EMAIL'];
    const password = process.env[env+'_RESELLER_PASSWORD'];
    var user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), password:randomizer.RandomPassword(), nik:'', address_ktp:'Jalan Testing'}

    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.fillFormRegistrationWithMelakaOmniEmailAccount();
    await registerMMPage.validateEmailConfirmationPage();
    await registerMMPage.clickRegisterWithDifferentEmail();
    await registerMMPage.validateRedirectedToRegisterPage();
});

test('User not yet login chekcout in Melaka Market ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.checkoutProductOnMelakaMarket();
    await melakaMarketPage.openLoginPageFromMelakaMarketCheckout();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.validateRedirectedToRegisterPage();
});

test('User open "Kebijakan Privasi" Melaka App from checklist link ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.openKebijakanPrivasiLinkMelakaApp();
});

test('User open "Ketentuan Pengguna" Melaka App from checklist link ( tags: @register-melaka-market @melaka-market-account-smoke-test-parallel @melaka-market-account-nightly-parallel )', async ({page})=>
{
    await melakaMarketPage.goToMelakaMarketPage();
    await melakaMarketPage.openLoginPageFromMelakaMarketAccount();
    await loginPage.goToRegisterFromLoginPageFromMelakaMarket();
    await registerMMPage.openKetentuanPenggunaLinkMelakaApp();
});

