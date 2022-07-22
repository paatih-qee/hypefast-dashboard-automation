const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/SaaS-Dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    registerPage.goToRegisterPage();
});

test.skip('@saas - User success register with phone number data', async ({page})=>
{
    await registerPage.validRegisterWithPhoneNumber();
});

test.skip('@saas - User success register without phone number data', async ({page})=>
{
    await registerPage.validRegisterWithoutPhoneNumber();
});

test.skip('@saas - Form register validation', async ({page})=>
{
    await registerPage.validateRegisterFormWithEmptyText();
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
