const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const fileGenerator = require('../../helper/fileGenerator')
let saasDashboard, registerPage, editProfilePage,loginPage, editProfileChangeEmailPage, homePage,
mpConnectionPage, customerAnalysisPage, customerDemographyPage, customerSegmentationPage, customerImportPage,
mailtrapPage,env

//paralel semua
//di staging
//usernya sendiri juga ada pengaruh yang lain dan aman
//@e2e-customer-analysis-dekstop-parallel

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
    customerAnalysisPage = saasDashboard.getCustomerAnalysisPage();
    customerDemographyPage = saasDashboard.getCustomerAnalysis_DemographyPage();
    customerSegmentationPage = saasDashboard.getCustomerAnalysis_SegmentationPage();
    customerImportPage = saasDashboard.getCustomerAnalysis_ImportPage();
    mailtrapPage = saasDashboard.getMailtrapPage();
    env = process.env.ENV;
});

test('[This test no longer valid due to this epic PORT-177] Customer Demography - Login using verified Melaka account and change email using new account (unverified) then access Demography Overview menu ( tags:)', async ({page})=>
{
    // Test data
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    test.slow();
    // Go to register page from landing page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Handle notification when opening to Edit Profile, from Register page
    await homePage.checkNotificationReminder();
    // Handle financing banner
    //await homePage.checkFinancingBannerAndClose();
    // Validate Customer Infography page with unverified account
    await homePage.clickCustomerAnalysisMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user1.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Handle notification when opening to Edit Profile, from Register page
    await homePage.checkNotificationReminder();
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

test('Customer Demography - User not login and directly access to the customer demography menu url ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    // Go to Melaka landing page
    await loginPage.goToLoginPage();
    // Hit direct url customer demography page
    await customerDemographyPage.hitDirectUrlCustomerInfographic();
});

test('Customer Demography - Login with User access seller academy from customer demographic( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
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

test('Customer Demography - Check title of Customer Demographic ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer infography visibility
    await customerDemographyPage.verifyHeaderCustomerDemographicPage();
    // Verify default filter
    await customerDemographyPage.validateDefaultFilterByMarketplaceWhenHasConnection();

});

test('Customer Demography - User have no marketplace connection can access to marketplace connection from customer demography ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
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
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
});

test('Customer Demography - Verify customer demography with user that only connected to expired Tiktok and have order data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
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

    test.slow();

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateDefaultFilterByMarketplaceWhenHasConnection();
    // Verify customer infography visibility
    await customerDemographyPage.verifySellerAcademyTextLink();
    await customerDemographyPage.verifyDefaultTransactionPeriodFilter();
    await customerDemographyPage.verifyCustomerLocationProvincesDataVisible();
    await customerDemographyPage.verifyNominalTransactionDataVisible();
    await customerDemographyPage.verifyOrderFrequenciesDataVisible();
    await customerDemographyPage.verifyFooterData();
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

test('Customer Demography - Verify customer demography with user that only connected to expired Tiktok and no order data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytiktokexpirednoorder@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateNoFilterByMarketplaceWhenNoData();
    await customerDemographyPage. verifyCustomerInfographicPageWhenNoMarketplaceConnection();
    // // Verify customer infography visibility have no data
    // await customerDemographyPage.verifyAllsectionNoOrderData();
    // // Filter by Marketplace Tiktok to be checked
    // await customerDemographyPage.filterByMarketplace('Tiktok');
    // await customerDemographyPage.verifyAllsectionNoOrderData();
});

test('Customer Demography - Verify customer demography with user only connected to Shopee Tokopedia and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummyshopeetokopedia@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateNoFilterByMarketplaceWhenNoData();
    // // Verify customer infography visibility have no data
    // await customerDemographyPage.verifyAllsectionNoOrderData();
    await customerDemographyPage.validateNoCustomerData();
});

test('Customer Demography - Verify customer demography with user only connected to Shopee Tiktok and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummyshopeetiktok@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateNoFilterByMarketplaceWhenNoData();
    // // Verify customer infography visibility have no data
    // await customerDemographyPage.verifyAllsectionNoOrderData();
    await customerDemographyPage.validateNoCustomerData();
});

test('Customer Demography - Verify customer demography with user only connected to Tokopedia Tiktok and have no data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
{
    // Test data
    const account = {email:'akundummytokopediatiktok@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateNoFilterByMarketplaceWhenNoData();
    // // Verify customer infography visibility have no data
    // await customerDemographyPage.verifyAllsectionNoOrderData();
    await customerDemographyPage.validateNoCustomerData();
});

test('Customer Demography - Filter data by all connected marketplaces ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    // Test data
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateDefaultFilterByMarketplaceWhenHasConnection();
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

test('Customer Demography - Filter data by date range for all marketplaces ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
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
    const aov = 'Rp 108.275';
    const order_freq = [['1x','6'],['2x','4'],['3x','1'],['>3x','4']];
    const gender = [['Wanita','26.5%'],['Pria','58.8%'],['Tidak Diketahui','14.7%']];
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerDemographyPage.verifyHeaderCustomerInfographicPage();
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

test('Customer Demography - Verify DKI Jakarta detail infographic for all marketplaces ( tags: @e2e-customer-analysis-dekstop-parallel @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel @test-cust)', async ({page})=>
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
    await customerDemographyPage.verifyHeaderCustomerInfographicPage();
    // Filter by Date
    await customerDemographyPage.filterByDate(startDate, endDate);
    await customerDemographyPage.validateDKIData(jakartaData);
});

test('Customer Segmentation - Verify customer segmentations when no connection( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel)', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerAnalysisPage.clickCustomerSegmentationTab();
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateNoMarketplaceConnection();
});

test('Customer Segmentation - Verify customer segmentations when has connection but no customer data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_AJ_EMPTY_DATA_USERNAME'], password:process.env[env+'_AJ_EMPTY_DATA_PASSWORD']};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerAnalysisPage.clickCustomerSegmentationTab();
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateNoCustomerData();
});

test('Customer Segmentation - Verify customer segmentations when customer segmentation data already generated( tags: @ca1 @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    // Test data
    // Need to fill the data
    // delete because feature sunset
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};
    const best_data = {percentage:'30%', total_customer:'67', avg_trx:'5', avg_spending:'Rp 2.000.000'}
    const loyal_data = {percentage:'12%', total_customer:'13', avg_trx:'1', avg_spending:'Rp 100.000'}
    const brave_data = {percentage:'15%', total_customer:'2', avg_trx:'3', avg_spending:'Rp 900.000'}
    const routine_data = {percentage:'13%', total_customer:'2', avg_trx:'2', avg_spending:'Rp 400.000'}
    const new_data = {percentage:'6%', total_customer:'1', avg_trx:'1', avg_spending:'Rp 50.000'}
    const stale_data = {percentage:'19%', total_customer:'1', avg_trx:'4', avg_spending:'Rp 1.000.000'}
    const regular_data = {percentage:'5%', total_customer:'2', avg_trx:'1', avg_spending:'Rp 500.000'}
    const data = {best:best_data,loyal:loyal_data,brave:brave_data,routine:routine_data,new:new_data,stale:stale_data,regular:regular_data};
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerAnalysisPage.clickCustomerSegmentationTab();;
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateCustomerSegmentation(data);
});

test('Customer Segmentation - Verify customer segmentations when return no segmented customer ( @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    // Test data
    // Need to fill the data
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify customer demography pages
    await customerAnalysisPage.clickCustomerSegmentationTab();;
    // Validate customer segmentation when has data
    await customerSegmentationPage.validateNoCustomerSegmentationData();
});

test('Customer Segmentation - Verify learn more about customer segmentation ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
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
    await customerAnalysisPage.clickCustomerSegmentationTab();
    // Verify access seller academy page
    await customerSegmentationPage.AccessSegmentationLearnMoreTextLink();

});

test('Customer Analysis Import - Validate form import instructions all marketplaces ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']};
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
    await customerImportPage.validateUploadSection('shopee');
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateInstruction('tokopedia');
    await customerImportPage.validateUploadSection('tokopedia');
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateInstruction('tiktok');
    await customerImportPage.validateUploadSection('tiktok');
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.validateInstruction('shopify');
    await customerImportPage.validateUploadSection('shopify');
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.validateInstruction('offline');
    await customerImportPage.validateUploadSection('offline');
});

test('Customer Analysis Import - Validate download template file offline channel ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};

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
});

test('Customer Analysis Import - Validate import using invalid extention file ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};

    const path = './utils/source-files/bannerv2.png';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.validateUploadWithInvalidFileExtention(path);
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateUploadWithInvalidFileExtention(path);
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateUploadWithInvalidFileExtention(path);
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.validateUploadWithInvalidFileExtention(path);
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.validateUploadWithInvalidFileExtention(path);
});

test('Customer Analysis Import - Validate import using invalid file size ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};

    const csv_path = './utils/source-files/CSV more than 5MB - Sheet1.csv';
    const csv_filename = 'CSV more than 5MB - Sheet1.csv';
    const xlsx_path = './utils/source-files/XLSX more than 5MB.xlsx';
    const xlsx_filename = 'XLSX more than 5MB.xlsx';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.validateUploadWithInvalidFileSize(xlsx_path, xlsx_filename);
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateUploadWithInvalidFileSize(xlsx_path, xlsx_filename);
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateUploadWithInvalidFileSize(csv_path, csv_filename);
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.validateUploadWithInvalidFileSize(csv_path, csv_filename);
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.validateUploadWithInvalidFileSize(csv_path, csv_filename);
});

test('Customer Analysis Import - Validate import using file with invalid format ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};
    const xlsx_path = './utils/source-files/invalid-cust-analysis-data.xlsx';
    const xlsx_filename = 'invalid-cust-analysis-data.xlsx';
    const csv_path = './utils/source-files/invalid-keyword.csv';
    const csv_filename = 'invalid-keyword.csv';

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.validateUploadWithInvalidFormat(xlsx_path,xlsx_filename);
    await customerImportPage.clickBatal();
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateUploadWithInvalidFormat(xlsx_path,xlsx_filename);
    await customerImportPage.clickBatal();
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateUploadWithInvalidFormat(csv_path,csv_filename);
    await customerImportPage.clickBatal();
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.validateUploadWithInvalidFormat(csv_path,csv_filename);
    await customerImportPage.clickBatal();
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.validateUploadWithInvalidFormat(csv_path,csv_filename);
});

test('Customer Analysis Import - Validate import using file with invalid value ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']};
    const tiktok_path = './utils/source-files/tiktok-invalid.csv';
    const tiktok_filename = 'tiktok-invalid.csv';
    const tiktok_invalid_column = 'SKU Subtotal Before Discount, Shipping Fee After Discount, Order Amount'
    const shopify_path = './utils/source-files/shopify-invalid.csv';
    const shopify_filename = 'shopify-invalid.csv';
    const invalid_shopify_column = 'Subtotal, Total'
    const offline_path = './utils/source-files/offline-invalid.csv';
    const offline_filename = 'offline-invalid.csv';
    const invalid_offline_column = 'Jumlah Item, Harga Total'
    const shopee_path = './utils/source-files/shopee-invalid.xlsx';
    const shopee_filename = 'shopee-invalid.xlsx';
    const shopee_invalid_row = '2, 3, 4'
    const tokopedia_path = './utils/source-files/tokopedia-invalid.xlsx';
    const tokopedia_filename = 'tokopedia-invalid.xlsx';
    const tokopedia_invalid_row = '6, 7, 8, 9'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // click import
    await customerDemographyPage.clickImportButton();
    await customerImportPage.chooseMarketplace('shopee');
    await customerImportPage.validateUploadWithInvalidMultiRowValue(shopee_path,shopee_filename, shopee_invalid_row);
    await customerImportPage.chooseMarketplace('tokopedia');
    await customerImportPage.validateUploadWithInvalidMultiRowValue(tokopedia_path,tokopedia_filename,tokopedia_invalid_row);
    await customerImportPage.chooseMarketplace('tiktok');
    await customerImportPage.validateUploadWithInvalidMultiColumnValue(tiktok_path,tiktok_filename,tiktok_invalid_column);
    await customerImportPage.chooseMarketplace('shopify');
    await customerImportPage.validateUploadWithInvalidMultiColumnValue(shopify_path,shopify_filename,invalid_shopify_column);
    await customerImportPage.chooseMarketplace('offline');
    await customerImportPage.validateUploadWithInvalidMultiColumnValue(offline_path,offline_filename,invalid_offline_column);
});

test('Customer Analysis Import - Validate success import Shopee customer order data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};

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
    await customerDemographyPage.validateUploadSuccess();
});

test('Customer Analysis Import - Validate success import Tokopedia customer order data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};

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
    await customerDemographyPage.validateUploadSuccess();
});

test('Customer Analysis Import - Validate success import TikTok customer order data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};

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
    await customerDemographyPage.validateUploadSuccess();
});

test('Customer Analysis Import - Validate success import Shopify customer order data ( tags: @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};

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
    await customerDemographyPage.validateUploadSuccess();
});

test('Customer Analysis Import - Validate success import Offline Channel customer order data ( tags: @e2e-customer-analysis-dekstop-parallel @melaka-cust-analysis @melaka-regression-cust-analysis-parallel @smoke-test-cust-analysis-parallel )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};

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
    await customerDemographyPage.validateUploadSuccess();
});

test.skip('[Deprecated] Customer Demography - Verify customer demography with user that only connected to Tiktok and have no data ( tags: )', async ({page})=>
{
    // Test data
    const account = {email:'akundummytiktoknoorder@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify user can access customer demography menu
    await homePage.clickCustomerAnalysisMenu();
    // Verify default filter
    await customerDemographyPage.validateNoFilterByMarketplaceWhenNoData();
    // // Verify customer infography visibility have no data
    // await customerDemographyPage.verifyAllsectionNoOrderData();
    await customerDemographyPage.validateNoCustomerData();
});
