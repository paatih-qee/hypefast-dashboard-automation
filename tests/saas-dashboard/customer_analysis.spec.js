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
    customerSegmentationPage = saasDashboard.getCustomerAnalysis_SegmentationPage();
    customerImportPage = saasDashboard.getCustomerAnalysis_ImportPage();
    mailtrapPage = saasDashboard.getMailtrapPage();
    env = process.env.ENV;
});

test('Customer Demography - Login using verified Melaka account and change email using new account (unverified) then access Demography Overview menu ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Test data
    new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    update_email_data = {email:randomizer.RandomEmail()}

    test.slow();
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
    await homePage.clickCustomerAnalysisMenu();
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
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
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
    await homePage.clickCustomerAnalysisMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
});

test('Customer Demography - User not login and directly access to the customer demography menu url ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Go to Melaka landing page
    await loginPage.goToLoginPage();
    // Hit direct url customer demography page
    await customerDemographyPage.hitDirectUrlCustomerInfographic();
});

test('Customer Demography - Login with User access seller academy from customer demographic( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify access seller academy page
    await customerDemographyPage.AccessSellerAcademyTextLink();
});

test('Customer Demography - Check title of Customer Demographic ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tokopedia', 'Shopee', 'Tiktok');
    // Verify customer infography visibility
    await customerDemographyPage.verifyHeaderCustomerDemographicPage(); // Defect SAAS-4610

});

test('Customer Demography - User have no marketplace connection can access to marketplace connection from customer demography ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer infografic overview page
    await customerDemographyPage.verifyCustomerInfographicPageWhenNoMarketplaceConnection();
    // access to marketplace connection page
    await customerDemographyPage.verifyAddMarketplaceConnectionButton();
    // verify no marketplace connected
    await mpConnectionPage.verifyNoMarketplaceConnected()
});

test('Customer Demography - Verify customer demography with user that only connected to expired Tiktok and have order data ( tags: @melaka-cust-analysis )', async ({page})=>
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
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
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

test('Customer Demography - Verify customer demography with user that only connected to expired Tiktok and no order data ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytiktokexpirednoorder@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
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

test('Customer Demography - Verify customer demography with user that only connected to Tiktok and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytiktoknoorder@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify marketplace filter checkbox of Tiktok is enabled and checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tiktok');
    // Verify marketplace filter checkbox of Shopee and Tokopedia is disabled and unchecked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Demography - Verify customer demography with user only connected to Shopee Tokopedia and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummyshopeetokopedia@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee', 'Tokopedia');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Tiktok');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Demography - Verify customer demography with user only connected to Shopee Tiktok and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummyshopeetiktok@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee', 'Tiktok');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Tokopedia');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Demography - Verify customer demography with user only connected to Tokopedia Tiktok and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytokopediatiktok@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify marketplace filter checkbox of Shopee is checked
    await customerDemographyPage.verifyConnectedMarketplaceFilter('Tokopedia', 'Tiktok');
    // Verify marketplace filter checkbox of Tokopedia is checked
    await customerDemographyPage.verifyUnconnectedMarketplaceFilter('Shopee');
    // Verify customer infography visibility have no data
    await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Demography - Filter data by all connected marketplaces ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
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

test('Customer Demography - Filter data by date range for all marketplaces ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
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
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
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

test('Customer Demography - Verify DKI Jakarta detail infographic for all marketplaces ( tags: @melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel )', async ({page})=>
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
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    // await customerDemographyPage.verifyHeaderCustomerInfographicPage(); Defect SAAS-4610
    // Filter by Date
    await customerDemographyPage.filterByDate(startDate, endDate);
    await customerDemographyPage.validateDKIData(jakartaData);
});

test.skip('Customer Segmentation - Verify customer segmentations default page (no customer data) ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerDemographyPage.clickCustomerSegmentationTab();
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateNoCustomerData();
});

test.skip('Customer Segmentation - Verify customer segmentations when customer segmentation data already generated( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};
    const data = {best:'',loyal:'',brave:'',routine:'',new:'',stale:'',regular:''};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerDemographyPage.clickCustomerSegmentationTab();
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateCustomerSegmentation(data);
});

test.skip('Customer Segmentation - Verify customer segmentations when return no segmented customer ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerDemographyPage.clickCustomerSegmentationTab();
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateNoCustomerSegmentationData();
});

test.skip('Customer Segmentation - Verify learn more about customer segmentation ( tags: @x-melaka-cust-analysis @melaka-regression-cust-demographic-parallel @smoke-test-melaka-demographic-parallel)', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerDemographyPage.clickCustomerSegmentationTab();
    // Verify access seller academy page
    await customerSegmentationPage.AccessSegmentationLearnMoreTextLink();

});

test.skip('Customer Analysis Import - Validate form import instructions all marketplaces ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    // validate import page
    await customerImportPage.validateImportPage();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.validateInstruction('shopee');
    await customerImportPage.validateUploadSection();
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateInstruction('tokopedia');
    await customerImportPage.validateUploadSection();
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateInstruction('tiktok');
    await customerImportPage.validateUploadSection();
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.validateInstruction('shopify');
    await customerImportPage.validateUploadSection();
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.validateInstruction('offline');
    await customerImportPage.validateUploadSection();
});

test.skip('Customer Analysis Import - Validate download template file offline channel ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.clickDownload();
    await customerImportPage.validateDownloadSuccess();
});

test.skip('Customer Analysis Import - Validate import using invalid extention file ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];
    const path = './utils/source-files/bannerv2.png';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.validateUploadWithInvalidFileExtention(path);
});

test.skip('Customer Analysis Import - Validate import using invalid file size ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];
    const path = './utils/source-files/bannerv2.png';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateUploadWithInvalidFileSize(path);
});

test.skip('Customer Analysis Import - Validate import using file with invalid value ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];
    const path = '';
    const filename = '';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateUploadWithInvalidValue(path,filename);
});

test.skip('Customer Analysis Import - Validate success import Shopee customer order data ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.uploadOrderEntriesFile('shopee');
    await customerImportPage.clickSimpan();
    await customerImportPage.validateUploadSuccess();
});

test.skip('Customer Analysis Import - Validate success import Tokopedia customer order data ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.uploadOrderEntriesFile('tokopedia');
    await customerImportPage.clickSimpan();
    await customerImportPage.validateUploadSuccess();
});

test.skip('Customer Analysis Import - Validate success import TikTok customer order data ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.uploadOrderEntriesFile('tiktok');
    await customerImportPage.clickSimpan();
    await customerImportPage.validateUploadSuccess();
});

test.skip('Customer Analysis Import - Validate success import Shopify customer order data ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.uploadOrderEntriesFile('shopify');
    await customerImportPage.clickSimpan();
    await customerImportPage.validateUploadSuccess();
});

test.skip('Customer Analysis Import - Validate success import Offline Channel customer order data ( tags: @x-melaka-cust-analysis )', async ({page})=>
{
    const email = process.env[env+'_EMAIL'];
    const password = process.env[env+'_PASSWORD'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.uploadOrderEntriesFile('offline');
    await customerImportPage.clickSimpan();
    await customerImportPage.validateUploadSuccess();
});

// test.skip('(X - No Account) Customer Demography - Verify customer demography with user that only connected to tokopedia ( tags: @melaka-cust-analysis @melaka-serial )', async ({page})=>
// {
//     // Test data
//     const account = {email:'', password:''};

//     // Go to login page
//     await loginPage.goToLoginPage();
//     // Login using verified email
//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
//     // Verify user can access customer demography menu
//     await homePage.clickCustomerAnalysisMenu();
//     // Verify customer infografic overview page
//     await customerDemographyPage.verifyConnectedMarketplaceFilter('Tokopedia only');
//     // Verify customer infography visibility
//     await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
// });

// test.skip('(X - No account) Customer Demography - Login with User that already connected to marketplace but have no customer demography data ( tags: @melaka-cust-analysis @melaka-serial )', async ({page})=>
// {
//     // Test data
//     const account = {email:'akunb@mail.com', password:'Testingdev123!'};

//     // Go to login page
//     await loginPage.goToLoginPage();
//     // Login using verified email
//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
//     // Verify user can access customer demography menu
//     await homePage.clickCustomerAnalysisMenu();
//     // Verify customer infografic overview page
//     await customerDemographyPage.verifyAllsectionNoOrderData();
// });

// test.skip('(X - No Account) Customer Demography - Verify customer demography with user that only connected to shopee ( tags: @melaka-cust-analysis @melaka-serial )', async ({page})=>
// {
//     // Test data
//     const account = {email:'akunb@mail.com', password:'Testingdev123!'};

//     // Go to login page
//     await loginPage.goToLoginPage();
//     // Login using verified email
//     await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
//     // Verify user can access customer demography menu
//     await homePage.clickCustomerAnalysisMenu();
//     // Verify marketplace source of order
//     await customerDemographyPage.verifyConnectedMarketplaceFilter('Shopee');
//     // Verify customer infography visibility
//     await customerDemographyPage.verifyCustomerInfographyVisibleWithData();
// });