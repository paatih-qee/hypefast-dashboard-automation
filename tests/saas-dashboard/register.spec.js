const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let saaSDashboard, homePage, loginPage, registerPage, accountActivationPage, mailTrapPage, businessInfoPage

test.describe.configure({ mode: 'parallel' });
// test data
const new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
const new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}
const registered_user = {name:randomizer.RandomName(), email: '', phone: '', password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    mailTrapPage = saaSDashboard.getMailtrapPage();
    businessInfoPage = saaSDashboard.getBusinessInformationPage();
    registerPage.goToRegisterPage();
});

test('User success register with phone number data ( tags: @flacky-test-only @melaka-register @melaka-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    await homePage.verifyAvatar(await new_user1.name);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(new_user1.email, new_user1.password);
    await homePage.verifyAvatar(await new_user1.name);
});

test('User success register without phone number data ( tags: @melaka-register @melaka-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.registerNewUserToSAASDashboard(new_user2);
    await homePage.verifyAvatar(await new_user2.name);
});

test('Form register validation ( tags: @melaka-register @melaka-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel )', async ({page})=>
{
    await registerPage.failedToAddRegisteredEmail(new_user1);
    await registerPage.validateRegisterFormWithEmptyText();
    await registerPage.validateRegisterFormWithInvalidFormat();
});

test('Go to Login page from Register page ( tags: @melaka-register @melaka-parallel @melaka-onb-production @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.goToLoginPageFromRegisterPage();
});

test('Go to TnC page from Register page ( tags: @melaka-register @melaka-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.goToSyaratdanKentuanPageFromRegisterPage();
});

test('Go to Landing page from Register page ( tags: @melaka-register @melaka-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.goToHomeFromRegisterPage();
});

test('Validate new register form empty state ( tags: )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
});

test('Validate new register form fields with invalid format ( tags: )', async({page}) =>{
    await registerPage.inputNameWithInvalidFormat();
    await registerPage.inputPhoneNumberWithInvalidFormat();
    await registerPage.inputBusinessNameWithInvalidFormat();
    await registerPage.inputEmailWithInvalidFormat();
    await registerPage.inputPasswordWithInvalidFormat();
});

test('Validate register with registered email and phone number ( tags: )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.validateEmailAndPhoneNumberAlreadyRegistered(registered_user);
});

test('New user register as Distributor until verified ( tags: )', async({page}) => {
    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'distributor');
    await businessInfoPage.fillBusinessInfoForDistributor(newTab);
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Toko Retail until verified ( tags: )', async({page}) => {
    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'toko retail');
    await businessInfoPage.fillBusinessInfoForTokoRetail(newTab);
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Brand until verified ( tags: )', async({page}) => {
    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'brand');
    await businessInfoPage.fillBusinessInfoForBrand(newTab);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('New user register as Penjual Online until verified ( tags: )', async({page}) => {
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.fillBusinessInfoForOnlineSeller(newTab);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('Unverified new user cannot redirect through Melaka using URL ( tags: )', async({page}) => {
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await accountActivationPage.hitURLFromAccountActivation();
});

test('New user register as Distributor and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'distributor');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Toko Retail and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'toko retail');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Brand and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'brand');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('New user register as Penjual Online and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});


// not handle the notion link

// test.skip('Go to Events page from Register page ( tags: @melaka-register @melaka-parallel )', async ({page})=>
// {
//     await registerPage.goToEvenPageFromRegisterPage();
// });

// test.skip('Go to Learning Center page from Register page ( tags: @melaka-register @melaka-parallel )', async ({page})=>
// {
//     await registerPage.goToLearningPageFromRegisterPage();
// });
