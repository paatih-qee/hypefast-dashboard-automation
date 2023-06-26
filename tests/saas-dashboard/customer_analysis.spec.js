const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    registerPage = saasDashboard.getRegisterPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    homePage = saasDashboard.getHomePage();
    mpConnectionPage = saasDashboard.getMarketplaceConnectionPage();
    customerDemographyPage = saasDashboard.getCustomerAnalysis_DemographyPage();
    mailtrapPage = saasDashboard.getMailtrapPage();
    env = process.env.ENV;
});

test('Customer Infographic - Login using verified Melaka account and change email using new account (unverified) then access Demography Overview menu ( tags: @melaka-demographics @melaka-smoke-test-serial-onb)', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    // Go to register page from landing page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Handle notification when opening to Edit Profile, from Register page
    await homePage.checkNotificationReminder();
    // Handle financing banner
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click logout button edit profile page
    await editProfilePage.clickLogoutButton();
    // Login using registered email and password
    await loginPage.loginWithCertainAccountToSaaSDashboard(await new_user1.email, await new_user1.password);
    // Validate Customer Infography page with unverified account
    await homePage.clickCustomerInfographicMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user1.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Handle notification when opening login page
    await homePage.checkNotificationReminder();
    // Handle financing banner
    await homePage.checkFinancingBannerAndClose();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user1);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infografic overview page
    await customerDemographyPage.verifyCustomerInfographicPageWhenNoMarketplaceConnection();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Validate Customer Infography page with unverified account
    await homePage.clickCustomerInfographicMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
});

test('Customer Infographic - User not login and directly access to the customer infographic menu url ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Go to Melaka landing page
    await loginPage.goToLoginPage();
    // Hit direct url customer infographic page
    await customerDemographyPage.hitDirectUrlCustomerInfographic();
});

test('Customer Infographic - Login with User access seller academy from customer demographic( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify access seller academy page
    await customerDemographyPage.AccessSellerAcademyTextLink();
});

test('Customer Infographic - Check title of Customer Demographic ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tokopedia', 'Shopee', 'Tiktok');
    // Verify customer infography visibility
    await customerDemographyPage.verifyHeaderCustomerDemographicPage(); // Defect SAAS-4610

});

test('Customer Infographic - User have no marketplace connection can access to marketplace connection from customer infographic ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infografic overview page
    await customerDemographyPage.verifyCustomerInfographicPageWhenNoMarketplaceConnection();
    // access to marketplace connection page
    await customerDemographyPage.verifyAddMarketplaceConnectionButton();
    // verify no marketplace connected
    await mpConnectionPage.verifyNoMarketplaceConnected()
});

test('Customer Infographic - Verify customer infographic with user that only connected to expired Tiktok and have order data ( tags: @melaka-demographics )', async ({page})=>
{
    // Test data
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const startDate = '2023-02-01';
    const endDate = '2023-02-28';
    const province1 = { name:'DKI JAKARTA', order:'1'};
    const province2 = { name:'JAWA TENGAH', order:'1'};
    const province3 = { name: 'BANTEN', order: '1'};
    const aov = 'Rp 200.000';
    const orderFreq = [['1x','3'],['2x','0'],['3x','0'],['>3x','0']];
    const gender = [['Wanita','33.3%'],['Pria','33.3%'],['Tidak Diketahui','33.3%']];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tiktok');
    // Verify marketplace filter checkbox of Shopee Tokopedia is disabled and unchecked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility
    // await customerDemographyPage.verifyHeaderCustomerInfographicPage(); Defect SAAS-4610
    await customerDemographyPage.verifySellerAcademyTextLink();
    await customerDemographyPage.verifyDefaultTransactionPeriodFilter();
    await customerDemographyPage.verifyCustomerLocationProvincesDataVisible();
    await customerDemographyPage.verifyNominalTransactionDataVisible();
    await customerDemographyPage.verifyOrderFrequenciesDataVisible();
    await customerDemographyPage.verifyFooterData();
    // Validate all data
    await customerDemographyPage.verifyCustomerLocationProvinceDataSpecificValue(province1, province2, province3);
    await customerDemographyPage.verifyNominalTransactionWithSpecificValue(aov);
    await customerDemographyPage.verifyOrderFrequenciesDataSpecificValue(orderFreq);
    await customerDemographyPage.verifyGenderDataSpecificValue(gender);
    // Filter by Marketplace Tiktok to be checked
    await customerDemographyPage.filterByMarketplace('Tiktok')
    // Validate all data
    await customerDemographyPage.verifyCustomerLocationProvinceDataSpecificValue(province1, province2, province3);
    await customerDemographyPage.verifyNominalTransactionWithSpecificValue(aov);
    await customerDemographyPage.verifyOrderFrequenciesDataSpecificValue(orderFreq);
    await customerDemographyPage.verifyGenderDataSpecificValue(gender);
    // Filter by Date
    await customerDemographyPage.filterByDate(startDate, endDate);
    // Validate specific data
    await customerDemographyPage.verifyCustomerLocationProvinceDataSpecificValue(province1, province2, province3);
    await customerDemographyPage.verifyNominalTransactionWithSpecificValue(aov);
    await customerDemographyPage.verifyOrderFrequenciesDataSpecificValue(orderFreq);
    await customerDemographyPage.verifyGenderDataSpecificValue(gender);
    // Filter by Marketplace Tiktok to be unchecked
    await customerDemographyPage.resetFilter();
    await customerDemographyPage.filterByMarketplace('No Marketplace');
    // Verify customer infografic overview page
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user that only connected to expired Tiktok and no order data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytiktokexpirednoorder@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tiktok');
    // Verify marketplace filter checkbox of Shopee Tokopedia is disabled and unchecked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
    // Filter by Marketplace Tiktok to be checked
    await customerDemographyPage.filterByMarketplace('Tiktok');
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user that only connected to Tiktok and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytiktoknoorder@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tiktok');
    // Verify marketplace filter checkbox of Shopee and Tokopedia is disabled and unchecked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user only connected to Shopee Tokopedia and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummyshopeetokopedia@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Tiktok');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user only connected to Shopee Tiktok and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummyshopeetiktok@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee', 'Tiktok');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Tokopedia');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user only connected to Tokopedia Tiktok and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytokopediatiktok@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tokopedia', 'Tiktok');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Shopee');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Filter data by all connected marketplaces ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infografic overview page
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee', 'Tokopedia', 'Tiktok');
    // Filter by Shopee
    await customerDemographyPage.filterByMarketplace('Shopee');
    // Verify customer infography visibility
    await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Tokopedia
    await customerDemographyPage.filterByMarketplace('Tokopedia');
    // Verify customer infography visibility
    await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Tiktok
    await customerDemographyPage.filterByMarketplace('Tiktok');
    // Verify customer infography visibility
    await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Shopee and Tokopedia
    await customerDemographyPage.filterByMarketplace('All');
    // Verify customer infography visibility
    await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Uncheck All Marketplace
    await customerDemographyPage.filterByMarketplace('No Marketplace');
    // Verify customer infografic overview page
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Filter data by date range for all marketplaces ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const startDate = '2022-11-13';
    const endDate1 = '2022-11-17';
    const endDate2 = '2023-02-26';
    const province1 = { name:'JAWA TENGAH', order:'2'};
    const province2 = { name:'BANTEN', order:'2'};
    const province3 = { name: 'DKI JAKARTA', order: '2'};
    const aov = 'Rp 123.629';
    const order_freq = [['1x','6'],['2x','4'],['3x','1'],['>3x','3']];
    const gender = [['Wanita','30.0%'],['Pria','60.0%'],['Tidak Diketahui','10.0%']];
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infographic pages
    // await customerDemographyPage.verifyHeaderCustomerInfographicPage(); Defect SAAS-4610
    await customerDemographyPage.verifySellerAcademyTextLink();
    // Filter by Date
    await customerDemographyPage.filterByDate(startDate, endDate1);
    await customerDemographyPage.resetFilter();
    await customerDemographyPage.verifyDefaultTransactionPeriodFilter();
    await customerDemographyPage.filterByDate(startDate, endDate2);
    // Validate specific data
    await customerDemographyPage.verifyCustomerLocationProvinceDataSpecificValue(province1, province2, province3);
    await customerDemographyPage.verifyNominalTransactionWithSpecificValue(aov);
    await customerDemographyPage.verifyOrderFrequenciesDataSpecificValue(order_freq);
    await customerDemographyPage.verifyGenderDataSpecificValue(gender);
    await customerDemographyPage.verifyFooterData();
});

test('Customer Infographic - Verify DKI Jakarta detail infographic for all marketplaces ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const startDate = '2022-11-13';
    const endDate = '2023-02-24';
    const jakBar = {name:'KOTA JAKARTA BARAT', order:'0'};
    const jakPus = {name:'KOTA JAKARTA PUSAT', order:'1'};
    const jakSel = {name:'KOTA JAKARTA SELATAN', order:'1'};
    const jakTim = {name:'KOTA JAKARTA TIMUR', order:'0'};
    const jakUt = {name:'KOTA JAKARTA UTARA', order:'0'};
    const jakartaData = {name:'DKI JAKARTA', order:'2', cities:[jakPus, jakSel, jakBar, jakTim, jakUt]};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infographic pages
    // await customerDemographyPage.verifyHeaderCustomerInfographicPage(); Defect SAAS-4610
    // Filter by Date
    await customerDemographyPage.filterByDate(startDate, endDate);
    await customerDemographyPage.validateDKIData(jakartaData);
});

// test.skip('(X - No Account) Customer Infographic - Verify customer infographic with user that only connected to tokopedia ( tags: @melaka-demographics @melaka-serial )', async ({page})=>
// {
//     // Test data
//     const account = {email:'', password:''};

//     // Go to login page
//     await loginPage.goToLoginPage();
//     // Login using verified email
//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
//     // Verify user can access customer infographic menu
//     await homePage.clickCustomerInfographicMenu();
//     // Verify customer infografic overview page
//     await customerDemographyPage.verifyConnectedMarketplaceFilter('Tokopedia only');
//     // Verify customer infography visibility
//     await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
// });

// test.skip('(X - No account) Customer Infographic - Login with User that already connected to marketplace but have no customer infographic data ( tags: @melaka-demographics @melaka-serial )', async ({page})=>
// {
//     // Test data
//     const account = {email:'akunb@mail.com', password:'Testingdev123!'};

//     // Go to login page
//     await loginPage.goToLoginPage();
//     // Login using verified email
//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
//     // Verify user can access customer infographic menu
//     await homePage.clickCustomerInfographicMenu();
//     // Verify customer infografic overview page
//     await customerDemographyPage.verifyAllsectionNoOrderData();
// });

// test.skip('(X - No Account) Customer Infographic - Verify customer infographic with user that only connected to shopee ( tags: @melaka-demographics @melaka-serial )', async ({page})=>
// {
//     // Test data
//     const account = {email:'akunb@mail.com', password:'Testingdev123!'};

//     // Go to login page
//     await loginPage.goToLoginPage();
//     // Login using verified email
//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
//     // Verify user can access customer infographic menu
//     await homePage.clickCustomerInfographicMenu();
//     // Verify marketplace source of order
//     await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee');
//     // Verify customer infography visibility
//     await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
// });