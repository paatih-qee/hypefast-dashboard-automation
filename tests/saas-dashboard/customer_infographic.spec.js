const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    registerPage = saasDashboard.getRegisterPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    homePage = saasDashboard.getHomePage();
    mpConnectionPage = saasDashboard.getMarketplaceConnectionPage();
    customerInfographicPage = saasDashboard.getCustomerInfographicPage();
    mailtrapPage = saasDashboard.getMailtrapPage();
});

test('Customer Infographic - Login using verified Melaka account and change email using new account (unverified) then access Demography Overview menu ( tags: @melaka-demographics @melaka-smoke-test-serial-onb)', async ({page})=>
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
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user1);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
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
    // Validate Customer Infography page with unverified account
    await homePage.clickCustomerInfographicMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
});

test('Customer Infographic - User not login and directly access to the customer infographic menu url ( tags: @melaka-demographics @melaka-serial )', async ({page})=>
{
    // Go to Melaka landing page
    await landingPage.goToLandingpage();
    // Hit direct url customer infographic page
    await customerInfographicPage.hitDirectUrlCustomerInfographic();
});

test('Customer Infographic - Login with User access seller academy from customer demographic( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify access seller academy page
    await customerInfographicPage.AccessSellerAcademyTextLink();
});

test('Customer Infographic - User have no marketplace connection can access to marketplace connection from customer infographic ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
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
    await customerInfographicPage.verifyCustomerInfographicPageWhenNoMarketplaceConnection();
    // access to marketplace connection page
    await customerInfographicPage.verifyAddMarketplaceConnectionButton();
    // verify no marketplace connected
    await mpConnectionPage.verifyNoMarketplaceConnected()
});

test.skip('Customer Infographic - Verify customer infographic with user that only connected to expired Tiktok and have order data ( tags: @melaka-jobs )', async ({page})=>
{
    // Test data
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};
    const startDate = '';
    const endDate = '';
    const province1 = {name:'', order:''};
    const province2 = {name:'', order:''};
    const aov1 = '';
    const aov2 = '';
    const orderFreq1 = [];
    const orderFreq2 = [];
    const gender1 = [];
    const gender2 = [];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Tiktok');
    // Verify marketplace filter checkbox of Shopee Tokopedia is disabled and unchecked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Validate all data
    await customerInfographicPage.verifyCustomerLocationProvinceDataSpecificValue(province1);
    await customerInfographicPage.verifyNominalTransactionWithSpecificValue(aov1);
    await customerInfographicPage.verifyOrderFrequenciesDataSpecificValue(orderFreq1);
    await customerInfographicPage.verifyGenderDataSpecificValue(gender1);
    // Filter by Marketplace Tiktok to be checked
    await customerInfographicPage.filterByMarketplace('Tiktok')
    // Validate all data
    await customerInfographicPage.verifyCustomerLocationProvinceDataSpecificValue(province1);
    await customerInfographicPage.verifyNominalTransactionWithSpecificValue(aov1);
    await customerInfographicPage.verifyOrderFrequenciesDataSpecificValue(orderFreq1);
    await customerInfographicPage.verifyGenderDataSpecificValue(gender1);
    // Filter by Date
    await customerInfographicPage.filterByDate(startDate, endDate);
    // Validate specific data
    await customerInfographicPage.verifyCustomerLocationProvinceDataSpecificValue(province2);
    await customerInfographicPage.verifyNominalTransactionWithSpecificValue(aov2);
    await customerInfographicPage.verifyOrderFrequenciesDataSpecificValue(orderFreq2);
    await customerInfographicPage.verifyGenderDataSpecificValue(gender2);
    // Filter by Marketplace Tiktok to be unchecked
    await customerInfographicPage.filterByMarketplace('No Marketplace');
    // Verify customer infografic overview page
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user that only connected to expired Tiktok and no order data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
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
    // await customerInfographicPage.verifyConnectedMarketplaceFilter('Tiktok'); Defect https://hypefast-it.atlassian.net/browse/SAAS-3172
    // Verify marketplace filter checkbox of Shopee Tokopedia is disabled and unchecked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility have no data
    // await customerInfographicPage.verifyAllsectionNoOrderData(); Defect https://hypefast-it.atlassian.net/browse/SAAS-3172
    // Filter by Marketplace Tiktok to be checked
    // await customerInfographicPage.filterByMarketplace('Tiktok') Defect https://hypefast-it.atlassian.net/browse/SAAS-3172
    // Verify customer infography visibility have no data
    // await customerInfographicPage.verifyAllsectionNoOrderData(); Defect https://hypefast-it.atlassian.net/browse/SAAS-3172
});

test('Customer Infographic - Verify customer infographic with user that only connected to Shopee and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel )', async ({page})=>
{
    // Test data
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Shopee');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Tokopedia');
    // Verify customer infography visibility have no data
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user that only connected to Tiktok and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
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
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Tiktok');
    // Verify marketplace filter checkbox of Shopee and Tokopedia is disabled and unchecked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility have no data
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user only connected to Shopee Tokopedia and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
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
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Tiktok');
    // Verify customer infography visibility have no data
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user only connected to Shopee Tiktok and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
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
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Shopee', 'Tiktok');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Tokopedia');
    // Verify customer infography visibility have no data
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Verify customer infographic with user only connected to Tokopedia Tiktok and have no data ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel)', async ({page})=>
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
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Tokopedia', 'Tiktok');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerInfographicPage.verifyUnconnectedMarketplaceFilter('Shopee');
    // Verify customer infography visibility have no data
    await customerInfographicPage.verifyAllsectionNoOrderData();
});


test('Customer Infographic - Filter data by marketplaces( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel )', async ({page})=>
{
    // Test data
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infografic overview page
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Shopee', 'Tokopedia', 'Tiktok');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Shopee
    await customerInfographicPage.filterByMarketplace('Shopee');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Tokopedia
    await customerInfographicPage.filterByMarketplace('Tokopedia');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Shopee and Tokopedia
    await customerInfographicPage.filterByMarketplace('All');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Uncheck All Marketplace
    await customerInfographicPage.filterByMarketplace('No Marketplace');
    // Verify customer infografic overview page
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test.skip('Customer Infographic - Filter data by all connected marketplaces ( tags: @melaka-jobs )', async ({page})=>
{
    // Test data
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infografic overview page
    await customerInfographicPage.verifyConnectedMarketplaceFilter('Shopee', 'Tokopedia', 'Tiktok');
    // Filter by Shopee
    await customerInfographicPage.filterByMarketplace('Shopee');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Tokopedia
    await customerInfographicPage.filterByMarketplace('Tokopedia');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Tiktok
    await customerInfographicPage.filterByMarketplace('Tiktok');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Shopee and Tokopedia
    await customerInfographicPage.filterByMarketplace('All');
    // Verify customer infography visibility
    await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
    // Filter by Uncheck All Marketplace
    await customerInfographicPage.filterByMarketplace('No Marketplace');
    // Verify customer infografic overview page
    await customerInfographicPage.verifyAllsectionNoOrderData();
});

test('Customer Infographic - Filter data by date range ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const start_date = '2022-11-13';
    const end_date = '2022-11-17';
    const ex_date = '2022-11-14';
    const dkijakarta = {name:'DKI JAKARTA',order:'2'};
    const sumbar = {name:'SUMATERA BARAT',order:'1'};
    const aov = 'Rp 130.000';
    const order_freq = [['1x','7'],['2x','1'],['3x','2'],['>3x','2']];
    const gender = [['Wanita','25.0%'],['Pria','66.7%'],['Tidak Diketahui','8.3%']];
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infographic pages
    await customerInfographicPage.verifyHeaderCustomerInfographicPage();
    await customerInfographicPage.verifySellerAcademyTextLink();
    // Filter by Date
    await customerInfographicPage.filterByDate(start_date, ex_date);
    await customerInfographicPage.resetFilter();
    await customerInfographicPage.verifyDefaultTransactionPeriodFilter();
    await customerInfographicPage.filterByDate(start_date, end_date);
    // Validate specific data
    await customerInfographicPage.verifyCustomerLocationProvinceDataSpecificValue(dkijakarta,sumbar);
    await customerInfographicPage.verifyNominalTransactionWithSpecificValue(aov);
    await customerInfographicPage.verifyOrderFrequenciesDataSpecificValue(order_freq);
    await customerInfographicPage.verifyGenderDataSpecificValue(gender);
    await customerInfographicPage.verifyFooterData();
});

test.skip('Customer Infographic - Filter data by date range for all marketplaces ( tags: @melaka-jobs )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = { email:'akuna@mail.com', password:'Testingdev123!'};
    const startDate = ''; // Will be created later after there are orders from Tiktok
    const endDate1 = ''; // Will be created later after there are orders from Tiktok
    const endDate2 = ''; // Will be created later after there are orders from Tiktok
    const province1 = { name:'', order:''}; // Will be created later after there are orders from Tiktok
    const province2 = { name:'', order:''}; // Will be created later after there are orders from Tiktok
    const province3 = { name: '', order: ''}; // Will be created later after there are orders from Tiktok
    const aov = ''; // Will be created later after there are orders from Tiktok
    const order_freq = []; // Will be created later after there are orders from Tiktok
    const gender = []; // Will be created later after there are orders from Tiktok
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infographic pages
    await customerInfographicPage.verifyHeaderCustomerInfographicPage();
    await customerInfographicPage.verifySellerAcademyTextLink();
    // Filter by Date
    await customerInfographicPage.filterByDate(startDate, endDate2);
    await customerInfographicPage.resetFilter();
    await customerInfographicPage.verifyDefaultTransactionPeriodFilter();
    await customerInfographicPage.filterByDate(startDate, endDate1);
    // Validate specific data
    await customerInfographicPage.verifyCustomerLocationProvinceDataSpecificValue(province1, province2, province3);
    await customerInfographicPage.verifyNominalTransactionWithSpecificValue(aov);
    await customerInfographicPage.verifyOrderFrequenciesDataSpecificValue(order_freq);
    await customerInfographicPage.verifyGenderDataSpecificValue(gender);
    await customerInfographicPage.verifyFooterData();
});

test('Customer Infographic - Verify DKI Jakarta detail infographic ( tags: @melaka-demographics @melaka-regression-cust-demographic-parallel @melaka-smoke-test-parallel )', async ({page})=>
{
   // Test data
   // Need to fill the data
   const account = {email:'akuna@mail.com', password:'Testingdev123!'};
   const start_date = '2022-11-13';
   const end_date = '2022-11-17';
   const jakarta_barat = {name:'KOTA JAKARTA BARAT',order:'0'}
   const jakarta_pusat = {name:'KOTA JAKARTA PUSAT',order:'1'};
   const jakarta_selatan = {name:'KOTA JAKARTA SELATAN',order:'1'};
   const jakarta_timur = {name:'KOTA JAKARTA TIMUR',order:'0'}
   const jakarta_utara = {name:'KOTA JAKARTA UTARA',order:'0'}
   const dkijakarta_data = {name:'DKI JAKARTA',order:'2',cities:[jakarta_pusat,jakarta_selatan,jakarta_barat,jakarta_timur,jakarta_utara]};
   // Go to login page
   await loginPage.goToLoginPage();
   // Login using verified email
   await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
   // Verify user can access customer infographic menu
   await homePage.clickCustomerInfographicMenu();
   // Verify customer infographic pages
   await customerInfographicPage.verifyHeaderCustomerInfographicPage();
   //await this.verifySellerAcademyTextLink();
   // Filter by Date
   await customerInfographicPage.filterByDate(start_date, end_date);
   await customerInfographicPage.validateDKIData(dkijakarta_data);
});

test.skip('Customer Infographic - Verify DKI Jakarta detail infographic for all marketplaces ( tags: @melaka-jobs )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const startDate = ''; // Start date will be added later after there are Tiktok's orders
    const endDate = ''; // End date will be added later after there are Tiktok's orders
    const jakBar = {name:'KOTA JAKARTA BARAT', order:''}; // Order will be added later after there are Tiktok's orders
    const jakPus = {name:'KOTA JAKARTA PUSAT', order:''}; // Order will be added later after there are Tiktok's orders
    const jakSel = {name:'KOTA JAKARTA SELATAN', order:''}; // Order will be added later after there are Tiktok's orders
    const jakTim = {name:'KOTA JAKARTA TIMUR', order:''}; // Order will be added later after there are Tiktok's orders
    const jakUt = {name:'KOTA JAKARTA UTARA', order:''}; // Order will be added later after there are Tiktok's orders
    const jakartaData = {name:'DKI JAKARTA', order:'', cities:[jakPus, jakSel, jakBar, jakTim, jakUt]}; // Order will be added later after there are Tiktok's orders

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer infographic menu
    await homePage.clickCustomerInfographicMenu();
    // Verify customer infographic pages
    await customerInfographicPage.verifyHeaderCustomerInfographicPage();
    // Filter by Date
    await customerInfographicPage.filterByDate(startDate, endDate);
    await customerInfographicPage.validateDKIData(jakartaData);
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
//     await customerInfographicPage.verifyConnectedMarketplaceFilter('Tokopedia only');
//     // Verify customer infography visibility
//     await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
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
//     await customerInfographicPage.verifyAllsectionNoOrderData();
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
//     await customerInfographicPage.verifyConnectedMarketplaceFilter('Shopee');
//     // Verify customer infography visibility
//     await customerInfographicPage.verifyCustomerInfographyVisibleWithData();
// });