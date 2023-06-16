const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const env = process.env.ENV;

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    priceMonitor = saaSDashboard.getPriceMonitoringPage();
    addKeyword = saaSDashboard.getPriceMonitoringAddKeywordPage();
    keywordDetails = saaSDashboard.getPriceMonitoringKeywordDetailsPage();
});

test('No access to Price Monitoring when user unverified ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToPriceMonitoringMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToPriceMonitoringMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate no keyword monitoring as Free User ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validatePriceMonitoringPage();
    await priceMonitor.validateNoKeyword();
    await priceMonitor.validateUserType('free');
});

test('Validate no keyword monitoring as Paid User ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_PAID_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_PAID_NO_KEYWORD_PASSWORD'];
    const ex_date = '14 Jul 2050'

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateNoKeyword();
    await priceMonitor.validateUserType('paid', ex_date);
});

test('Validate a keyword monitoring details as Free User ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_ALERTED_EMAIL'];
    const password = process.env[env+'_FREE_ALERTED_PASSWORD'];
    const query = 'Rucas Black Caviar';
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free');
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    // TO DO
    // await keywordDetails.validateKeywordDetailsInformation(data);
    // await keywordDetails.validateKeywordDetailsGraph();
    // await keywordDetails.validateKeywordDetailsSummaryCalculation(data);
});

test('Validate a keyword monitoring details as Paid User ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const query = '';
    const data = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('paid');
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    await keywordDetails.validateKeywordDetailsSummaryCalculation(data);
});

test('Validate alerted product from keyword monitoring result and see product details( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_PLAN_EMAIL'];
    const password = process.env[env+'_FREE_PLAN_PASSWORD'];
    const query = '';
    const data = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(query);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateAlertedProduct(data);
    await keywordDetails.clickAlertedProductName();
});

test('Validate alerted product from keyword monitoring result and visit store ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_ALERTED_EMAIL'];
    const password = process.env[env+'_FREE_ALERTED_PASSWORD'];
    const query = '';
    const data = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(query);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateAlertedProduct(data);
    await keywordDetails.clickKunjungiToko();
});

test('Validate form import file price monitoring ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateFileTemplateInstructions();
});

test('Validate download template file price monitoring ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateDownloadTemplateSuccess();
});

test('Validate import using invalid extention file ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];
    const path = './utils/source-files/bannerv2.png';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithInvalidFileExtention(path);
});

test('Validate import using invalid file size ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];
    const path = './utils/source-files/CSV more than 5MB - Sheet1.csv';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithInvalidFileSize(path);
});

test('Validate import using new keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const path = '';
    const filename = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(path, filename);
});

test('Validate import using similar keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const path = '';
    const filename = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(path, filename);
});

test('Validate import all failed keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const path = '';
    const filename = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(path, filename);
});

test('Validate import partial success keyword ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const path = '';
    const filename = '';
    const total_failed = '';
    const total_keyword = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(path, filename);
    await priceMonitor.validateSnackbarImportPartialSuccess(total_failed,total_keyword)
});

test('Validate import keyword when reach maximum daily quota limit( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const path = '';
    const filename = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateImportReachDailyLimit();
});

test('Validate import keyword when reach maximum keyword limit ( tags: @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_ALERTED_EMAIL'];
    const password = process.env[env+'_FREE_ALERTED_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateImportMaxQuotaLimit();
});

test('Validate filter period price monitoring ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_PLAN_EMAIL'];
    const password = process.env[env+'_FREE_PLAN_PASSWORD'];
    const query = '';
    const data = '';
    const start_date ='';
    const end_date = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free');
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.filterPeriod(start_date, end_date);
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    await keywordDetails.validateKeywordDetailsSummaryCalculation(data);
});

test('Validate filter marketplace price monitoring ( tags: @price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_PLAN_EMAIL'];
    const password = process.env[env+'_PAID_PLAN_PASSWORD'];
    const query = '';
    const data = '';
    const start_date ='';
    const end_date = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free');
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.filterByMarketplace('shopee');
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    await keywordDetails.validateKeywordDetailsSummaryCalculation(data);
    await keywordDetails.filterByMarketplace('tokopedia');
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    await keywordDetails.validateKeywordDetailsSummaryCalculation(data);

});
