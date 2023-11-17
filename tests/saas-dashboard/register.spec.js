const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let saaSDashboard, homePage, loginPage, registerPage

test.describe.configure({ mode: 'parallel' });
// test data
const new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
const new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    registerPage.goToRegisterPage();
});

test('User success register with phone number data ( tags: @flacky-test-only @melaka-register @melaka-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    await homePage.verifyAvatar(await new_user1.name);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // await homePage.checkFinancingBannerAndClose();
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

// not handle the notion link

// test.skip('Go to Events page from Register page ( tags: @melaka-register @melaka-parallel )', async ({page})=>
// {
//     await registerPage.goToEvenPageFromRegisterPage();
// });

// test.skip('Go to Learning Center page from Register page ( tags: @melaka-register @melaka-parallel )', async ({page})=>
// {
//     await registerPage.goToLearningPageFromRegisterPage();
// });
