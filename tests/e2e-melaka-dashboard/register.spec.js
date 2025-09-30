const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let saaSDashboard, homePage, loginPage, registerPage, accountActivationPage, mailTrapPage, businessInfoPage

test.describe.configure({ mode: 'parallel' });
// test data
const new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
const new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}
const registered_user = {name:randomizer.RandomName(), email: 'akuna@mail.com', phone: '87887563344', password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}

// serial
// akunnya khusu buat register aja dan random termasuk no tlp ga valid
// ga ada depedency sama test lain
// flaky biasanya di mail trap 
// staging
// @e2e-register-staging-dekstop-serial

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

test('User success register with phone number data ( tags: @e2e-register @e2e-parallel )', async ({page})=>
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

test('User success register without phone number data ( tags: @e2e-register @e2e-parallel )', async ({page})=>
{
    await registerPage.registerNewUserToSAASDashboard(new_user2);
    await homePage.verifyAvatar(await new_user2.name);
});

test('Form register validation ( tags: @e2e-register @e2e-parallel )', async ({page})=>
{
    await registerPage.failedToAddRegisteredEmail(new_user1);
    await registerPage.validateRegisterFormWithEmptyText();
    await registerPage.validateRegisterFormWithInvalidFormat();
});

test('Go to Login page from Register page ( tags: @e2e-register @e2e-parallel @melaka-register @melaka-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.goToLoginPageFromRegisterPage();
});

test('Go to TnC page from Register page ( tags: @e2e-register @e2e-parallel @melaka-register @melaka-parallel @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.goToSyaratdanKentuanPageFromRegisterPage();
});

test('Go to Landing page from Register page ( tags: @e2e-register @e2e-parallel @melaka-register @melaka-parallel @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel)', async ({page})=>
{
    await registerPage.goToHomeFromRegisterPage();
});

test('Validate new register form empty state ( tags: @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
});

test('Validate new register form fields with invalid format ( tags: @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) =>{
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.inputNameWithInvalidFormat();
    await registerPage.inputPhoneNumberWithInvalidFormat();
    await registerPage.inputBusinessNameWithInvalidFormat();
    await registerPage.inputEmailWithInvalidFormat();
    await registerPage.inputPasswordWithInvalidFormat();
});

test('Validate register with registered email and phone number ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerUsingRegisteredEmailAndPhoneNumber(registered_user);
    await registerPage.validateEmailAndPhoneNumberAlreadyRegistered();
});

test('New user register as Distributor until verified ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const productType = ["Peralatan Dapur", "Peralatan Rumah Tangga", "Pakaian Pria", "Pakaian Wanita"];
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}

    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('distributor');
    await businessInfoPage.fillAddressField("Jalan Distributor 1");
    await businessInfoPage.fillProvince("DKI JAKARTA");
    await businessInfoPage.fillCity("KOTA JAKARTA BARAT");
    await businessInfoPage.fillPostalCode("10120");
    await businessInfoPage.fillProductType(productType);
    await businessInfoPage.fillOrderPerMonth("501 - 2.500 Order/bulan");
    await businessInfoPage.clickSaveButton();
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('New user register as Toko Retail until verified ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const productType = ["Pakaian Anak-anak", "Sepatu & Sandal", "Pakaian Muslim", "Perawatan & Kecantikan", "Elektronik & Komputer", "Peralatan Kantor"];
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}

    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('toko retail');
    await businessInfoPage.fillAddressField("Jalan Retail 1");
    await businessInfoPage.fillProvince("DKI JAKARTA");
    await businessInfoPage.fillCity("KOTA JAKARTA BARAT");
    await businessInfoPage.fillPostalCode("10120");
    await businessInfoPage.fillProductType(productType);
    await businessInfoPage.fillOrderPerMonth("100 - 500 Order/bulan");
    await businessInfoPage.clickSaveButton();
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('New user register as Brand until verified ( tags: @111 @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const productType = ["Bayi & Persalinan"];
    const sellingChannels = ["Tokopedia", "Tiktok", "Shopee"];
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}

    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.fillAddressField("Jalan Distributor 1");
    await businessInfoPage.fillProvince("DKI JAKARTA");
    await businessInfoPage.fillCity("KOTA JAKARTA BARAT");
    await businessInfoPage.fillPostalCode("10120");
    await businessInfoPage.fillProductType(productType);
    await businessInfoPage.fillOrderPerMonth("> 5.000 Order/bulan");
    await businessInfoPage.fillSellingChannels(sellingChannels);
    await businessInfoPage.clickSaveButton();
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('New user register as Penjual Online until verified ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const productType = ["Olahraga & Outdoor", "Mainan & Hobi", "Furnitur"];
    const sellingChannels = ["Blibli"];
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.fillProductType(productType);
    await businessInfoPage.fillOrderPerMonth("< 100 Order/bulan");
    await businessInfoPage.fillSellingChannels(sellingChannels);
    await businessInfoPage.clickSaveButton();
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('Unverified user cannot redirect through Melaka using URL ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    await registerPage.goToLoginPageFromRegisterPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await accountActivationPage.validateAccountActivationPage('unverified@mail.com');
    await accountActivationPage.hitURLFromAccountActivation();
});

test('New user register as Distributor and skipped business info ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('distributor');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('New user register as Toko Retail and skipped business info ( tags: @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('toko retail');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('New user register as Brand and skipped business info ( tags: @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo();
});

test('New user register as Penjual Online and skipped business info ( tags: @e2e-register @e2e-parallel @melaka-new-register-serial @melaka-regression-register-serial @melaka-smoke-test-register-serial )', async({page}) => {
    const new_user3 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
    
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    await mailTrapPage.newVerifyEmail(await new_user3.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo();
});

test('New user register using only name & email ( tags: @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    const user = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: "00834573212", password:randomizer.RandomPassword(), businessName: "Toko Bagus .,-"}
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerUsingOnlyNameAndEmail(user);
});

test('Verified user as Distributor never visit business info page and fill only some business info ( tags: @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    const productType = ["Perlengkapan Hewan Peliharaan", "Bayi & Persalinan"];
    const account = {email: "auto.distributor@sdet.com", password: "Testingdev123!"};


    await registerPage.goToLoginPageFromRegisterPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await businessInfoPage.validateBusinessInfoPage('distributor');
    await businessInfoPage.fillAddressField("Jalan Distributor 1");
    await businessInfoPage.fillProductType(productType);
    await businessInfoPage.fillOrderPerMonth("< 100 Order/bulan");
});

test('Verified user as Toko Retail never visit business info page and fill only some business info ( tags: @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    const account = {email: "auto.toko_retail@sdet.com", password: "Testingdev123!"};

    await registerPage.goToLoginPageFromRegisterPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await businessInfoPage.validateBusinessInfoPage('toko retail');
    await businessInfoPage.fillProvince("DKI JAKARTA");
    await businessInfoPage.fillCity("KOTA JAKARTA BARAT");
    await businessInfoPage.fillPostalCode("10120");
    await businessInfoPage.fillOrderPerMonth("100 - 500 Order/bulan");
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo();
});

test('Verified user as Brand never visit business info page and fill only some business info ( tags: @e2e-register-staging-dekstop-serial @e2e-register @e2e-parallel  @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    const productType = ["Pakaian Pria"];
    const sellingChannels = ["Tokopedia", "Tiktok", "Shopee", "Lazada", "Blibli", "Toko Online Lainnya"];
    const account = {email: "auto.brand@sdet.com", password: "Testingdev123!"};

    await registerPage.goToLoginPageFromRegisterPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await businessInfoPage.validateBusinessInfoPage('brand');
    await businessInfoPage.fillAddressField("Jalan Distributor 1");
    await businessInfoPage.fillProvince("DKI JAKARTA");
    await businessInfoPage.fillSellingChannels(sellingChannels);
});

test('Verified user as Penjual Online never visit business info page and fill only some business info ( tags: @e2e-register @e2e-parallel @melaka-new-register-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    const sellingChannels = ["Toko Online Lainnya"];
    const account = {email: "auto.online_seller@sdet.com", password: "Testingdev123!"};
    
    await registerPage.goToLoginPageFromRegisterPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.fillSellingChannels(sellingChannels);
});

test('Validate new register form empty state ( tags: @melaka-new-register-parallel @melaka-onb-production @melaka-mobile-smoke-test-parallel @melaka-regression-register-parallel @melaka-smoke-test-register-parallel )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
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
