const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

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

test.skip('@saas - User success register with phone number data', async ({page})=>
{
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    await homePage.verifyAvatar(await new_user1.name);
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(new_user1.email, new_user1.password);
    await homePage.verifyAvatar(await new_user1.name);
});

test.skip('@saas - User success register without phone number data', async ({page})=>
{
    await registerPage.registerNewUserToSAASDashboard(new_user2);
    await homePage.verifyAvatar(await new_user2.name);
});

test.skip('@saas - Form register validation', async ({page})=>
{
    await registerPage.failedToAddRegisteredEmail(new_user1);
    await registerPage.validateRegisterFormWithEmptyText();
    await registerPage.validateRegisterFormWithInvalidFormat();
});

test.skip('@saas - Go to Login page from Register page', async ({page})=>
{
    await registerPage.goToLoginPageFromRegisterPage();
});

test.skip('@saas - Go to TnC page from Register page', async ({page})=>
{
    await registerPage.goToSyaratdanKentuanPageFromRegisterPage();
});

test.skip('@saas - Go to Landing page from Register page', async ({page})=>
{
    await registerPage.goToHomeFromRegisterPage();
});

test.skip('@saas - Go to Events page from Register page', async ({page})=>
{
    await registerPage.goToEvenPageFromRegisterPage();
});

test.skip('@saas - Go to Learning Center page from Register page', async ({page})=>
{
    await registerPage.goToLearningPageFromRegisterPage();
});
