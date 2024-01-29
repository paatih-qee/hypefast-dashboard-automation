const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let saaSDashboard, homePage, loginPage, registerPage, accountActivationPage, mailTrapPage, businessInfoPage

test.describe.configure({ mode: 'parallel' });
// test data
const new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
const new_user2 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:'', password:randomizer.RandomPassword()}
const registered_user = {name:randomizer.RandomName(), email: 'akuna@mail.com', phone: '87887563344', password:randomizer.RandomPassword(), businessName: randomizer.RandomBusinessName()}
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

test('Validate new register form empty state ( tags: @melaka-new-register )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
});

test('Validate new register form fields with invalid format ( tags: @melaka-new-register )', async({page}) =>{
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.inputNameWithInvalidFormat();
    await registerPage.inputPhoneNumberWithInvalidFormat();
    await registerPage.inputBusinessNameWithInvalidFormat();
    await registerPage.inputEmailWithInvalidFormat();
    await registerPage.inputPasswordWithInvalidFormat();
});

test('Validate register with registered email and phone number ( tags: @melaka-new-register )', async({page}) => {
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerUsingRegisteredEmailAndPhoneNumber(registered_user);
    await registerPage.validateEmailAndPhoneNumberAlreadyRegistered();
});

test('New user register as Distributor until verified ( tags: )', async({page}) => {
    const productType = ["Pakaian Pria", "Peralatan Rumah Tangga"];

    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'distributor');
    await businessInfoPage.fillAddressField(newTab, "Jalan Distributor 1");
    await businessInfoPage.fillProvince(newTab, "DKI JAKARTA");
    await businessInfoPage.fillCity(newTab, "KOTA JAKARTA TIMUR");
    await businessInfoPage.fillPostalCode(newTab, "13890");
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "501 - 2500 Order/bulan");
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Toko Retail until verified ( tags: )', async({page}) => {
    const productType = ["Pakaian Wanita", "Pakaian Anak-anak", "Sepatu & Sandal", "Pakaian Muslim"];

    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'toko retail');
    await businessInfoPage.fillAddressField(newTab, "Jalan Retail 1");
    await businessInfoPage.fillProvince(newTab, "DKI JAKARTA");
    await businessInfoPage.fillCity(newTab, "KOTA JAKARTA TIMUR");
    await businessInfoPage.fillPostalCode(newTab, "13890");
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "> 5.000 Order/bulan");
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Brand until verified ( tags: )', async({page}) => {
    const productType = ["Perawatan & Kecantikan", "Bayi & Persalinan", "Kesehatan", "Koper & Tas"];
    const sellingChannels = ["Tokopedia", "Tiktok", "Shopee"];

    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'brand');
    await businessInfoPage.fillAddressField(newTab, "Jalan Distributor 1");
    await businessInfoPage.fillProvince(newTab, "DKI JAKARTA");
    await businessInfoPage.fillCity(newTab, "KOTA JAKARTA TIMUR");
    await businessInfoPage.fillPostalCode(newTab, "13890");
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "2.501 - 5.000 Order/bulan");
    await businessInfoPage.fillSellingChannels(newTab, sellingChannels);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('New user register as Penjual Online until verified ( tags: )', async({page}) => {
    const productType = ["Aksesoris Perhiasan", "Aksesoris Pakaian", "Bayi & Persalinan"];
    const sellingChannels = ["Blibli"];
    
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "101 - 500 Order/bulan");
    await businessInfoPage.fillSellingChannels(newTab, sellingChannels);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('Unverified user cannot redirect through Melaka using URL ( tags: )', async({page}) => {
    await registerPage.goToLoginPageFromRegisterPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await accountActivationPage.validateAccountActivationPage('unverified@mail.com');
    await accountActivationPage.hitURLFromAccountActivation();
});

//differ
test('New user register as Distributor and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'distributor');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

//differ
test('New user register as Toko Retail and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'toko retail');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

//differ
test('New user register as Brand and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'brand');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

//differ
test('New user register as Penjual Online and skipped business info ( tags: )', async({page}) => {
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.skipBusinessInfo(newTab);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('New user register using phone number start with 0 and business name using allowed special characters ( tags: @melaka-new-register )', async({page}) => {
    const user = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: "00834573212", password:randomizer.RandomPassword(), businessName: "Toko Bagus .,-"}
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerAsBrand(user);
});

test('New user register using only name & email ( tags: @melaka-new-register )', async({page}) => {
    const user = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: "00834573212", password:randomizer.RandomPassword(), businessName: "Toko Bagus .,-"}
    await registerPage.validateNewRegisterEmptyState();
    await registerPage.registerUsingOnlyNameAndEmail(user);
});

test('New user register as Distributor and fill only some business info ( tags: )', async({page}) => {
    const productType = ["Peralatan Kantor", "Furnitur", "Buku, Majalah & Audio"];

    await registerPage.registerAsDistributor(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'distributor');
    await businessInfoPage.fillAddressField(newTab, "Jalan Distributor 1");
    await businessInfoPage.fillProductType(newTab, productType);
    await businessInfoPage.fillOrderPerMonth(newTab, "< 100 Order/bulan");
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Toko Retail and fill only some business info ( tags: )', async({page}) => {
    const productType = ["Pakaian Pria"];

    await registerPage.registerAsTokoRetail(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'toko retail');
    await businessInfoPage.fillProvince(newTab, "DKI JAKARTA");
    await businessInfoPage.fillCity(newTab, "KOTA JAKARTA TIMUR");
    await businessInfoPage.fillPostalCode(newTab, "13890");
    await businessInfoPage.fillOrderPerMonth(newTab, "501 - 2500 Order/bulan");
    await businessInfoPage.validateRedirectToMainDashboardFromBizInfo(newTab);
});

test('New user register as Brand and fill only some business info ( tags: )', async({page}) => {
    const productType = ["Pakaian Pria"];
    const sellingChannels = ["Tokopedia", "Tiktok", "Shopee", "Lazada", "Blibli", "Lainnya (Instagram, Facebook, dll)", "Offline Store/Toko Fisik"];

    await registerPage.registerAsBrand(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'brand');
    await businessInfoPage.fillAddressField(newTab, "Jalan Distributor 1");
    await businessInfoPage.fillProvince(newTab, "DKI JAKARTA");
    await businessInfoPage.fillSellingChannels(newTab, sellingChannels);
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo(newTab);
});

test('New user register as Penjual Online and fill only some business info ( tags: )', async({page}) => {
    const productType = ["Pakaian Pria"];
    const sellingChannels = ["Lainnya (Instagram, Facebook, dll)"];
    
    await registerPage.registerAsOnlineSeller(new_user3);
    await accountActivationPage.validateAccountActivationPage(await new_user3.email);
    const newTab = await mailTrapPage.verifyEmail(await new_user3.email);
    await businessInfoPage.validateBusinessInfoPage(newTab, 'online seller');
    await businessInfoPage.fillSellingChannels(newTab, sellingChannels);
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
