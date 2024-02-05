const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const env = process.env.ENV;

let saaSDashboard,registerPage, loginPage, homePage, mailtrapPage, priceMonitor, addKeyword, keywordDetails,
accountActivationPage,businessInfoPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    priceMonitor = saaSDashboard.getPriceMonitoringPage();
    registerPage = saaSDashboard.getRegisterPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    addKeyword = saaSDashboard.getPriceMonitoringAddKeywordPage();
    keywordDetails = saaSDashboard.getPriceMonitoringKeywordDetailsPage();
    accountActivationPage = saaSDashboard.getAccountActivationPage();
    businessInfoPage = saaSDashboard.getBusinessInformationPage();
});

test('[This test no longer valid due to this epic PORT-177] No access to Price Monitoring when user unverified ( tags:)', async ({page})=>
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

test('Validate no keyword monitoring as Free User ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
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

test('Validate no keyword monitoring as Paid User ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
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

test('Validate a keyword monitoring with no result ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const query = 'testtting not included 12345';
    const data = {keyword:'testtting not included 12345',price_rules:'<= Rp 3.000',discount_rules:'> 15%',freq_rules:'Harian',channel_rules:'shopee & tokopedia'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free');
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateNoResultKeyword(data);
});

test('Validate a keyword monitoring with is still updating ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const query = 'Keyword Dummy In Progress';
    const data = {keyword:'Keyword Dummy In Progress',price_rules:'>= Rp 10.000',discount_rules:'< 20%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free');
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateOngoingKeyword(data);
});

test('Validate a keyword monitoring with active keyword as Free User ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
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
});

test('Validate a keyword monitoring with active keyword as Paid User ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_PAID_ALERTED_EMAIL'];
    const password = process.env[env+'_PAID_ALERTED_PASSWORD'];
    const query = 'Rucas Black Caviar';
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const ex_date ='20 Jun 2053'

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('paid', ex_date);
    await priceMonitor.searchKeyword(query);
    await priceMonitor.validateActiveKeyword(data);
});

test('Validate a keyword monitoring details( tags:@done-test-price @detail-summary @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const ex_date ='20 Jun 2053'
    const summaries = {sales_estimation:'Rp 4.196.000',sold_goods:'4',avg_prices:'Rp 1.049.000', avg_discount:'0%'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free', ex_date);
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    // Keyword details
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    await keywordDetails.validateKeywordDetailsSummaryCalculation(summaries);
});

test('Validate alerted product from keyword monitoring result and see product details tokopedia ( tags:@done-test-price @detail-summary @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const product = {product_name:'RUCAS Black Caviar Leather Shorts - 29',product_price:'Rp 898.000',product_discount:'0%', channel:'tokopedia', url:'https://www.tokopedia.com/whybackhomeid/rucas-black-caviar-leather-shorts-29'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateAlertedProduct(product);
    await keywordDetails.clickAlertedProductName(product.channel, product.url);
});

test('Validate alerted product from keyword monitoring result and see product details shopee ( tags:@done-test-price @detail-summary @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const product = {product_name:'Rucas Caviar Leather Black Season 8',product_price:'Rp 1.200.000',product_discount:'0%', channel:'shopee', url:'https://shopee.co.id/product/429938072/23738023529'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateAlertedProduct(product);
    await keywordDetails.clickAlertedProductName(product.channel, product.url);
});

test('Validate alerted product from keyword monitoring result and visit store tokopedia( tags:@done-test-price @detail-summary @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const product = {product_name:'RUCAS Black Caviar Leather Shorts - 29',product_price:'Rp 898.000',product_discount:'0%', channel:'tokopedia', url:'https://www.tokopedia.com/whybackhomeid'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateAlertedProduct(product);
    await keywordDetails.clickKunjungiToko(product.channel, product.url);
});

test('Validate alerted product from keyword monitoring result and visit store shopee( tags:@done-test-price @price-summary @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const product = {product_name:'Rucas Caviar Leather Black Season 8',product_price:'Rp 1.200.000',product_discount:'0%', channel:'shopee', url:'https://shopee.co.id/shop/429938072'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateAlertedProduct(product);
    await keywordDetails.clickKunjungiToko(product.channel, product.url);
});

test('Validate form import file price monitoring ( tags:@done-test-price @add-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateFileTemplateInstructions();
});

test('Validate download template file price monitoring ( tags:@done-test-price @add-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateDownloadTemplateSuccess();
});

test('Validate import using invalid extention file ( tags:@done-test-price @add-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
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

test('Validate import using invalid file size ( tags:@done-test-price @upload-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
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

test('Validate import keyword when reach maximum keyword limit ( tags: @done-test-price @upload-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring)', async ({page})=>
{
    const email = process.env[env+'_FREE_ALERTED_EMAIL'];
    const password = process.env[env+'_FREE_ALERTED_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateImportMaxQuotaLimit();
});

test('Validate import using new keyword, similar keyword, partial success keyword, and reach maximum daily quota limit ( tags: @done-test-price @upload-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    // Test data
    const new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:process.env[env+'_FREE_NO_KEYWORD_PASSWORD'], businessName: randomizer.RandomBusinessName()}
    const new_keyword_path = './utils/source-files/two-keyword-template.csv';
    const filename1 = 'two-keyword-template.csv';
    const new_keyword_data1 = {keyword:'Bohopanna Baby Jump Suite Rock',price_rules:'> Rp 62.000',discount_rules:'>= 3%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const new_keyword_data2 = {keyword:'Bohopanna Baby jeans gentle',price_rules:'= Rp 62.000',discount_rules:'= 3%',freq_rules:'Mingguan',channel_rules:'tokopedia'};
    const similar_keyword_path = './utils/source-files/similar-keyword.csv';
    const filename2 = 'similar-keyword.csv';
    const similar_keyword_data1 = {keyword:'Bohopanna Baby Jump Suite Rock',price_rules:'<= Rp 72.000',discount_rules:'<= 30%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const similar_keyword_data2 = {keyword:'Bohopanna Baby jeans gentle',price_rules:'< Rp 72.000',discount_rules:'= 20%',freq_rules:'Mingguan',channel_rules:'tokopedia'};
    const different_keyword_path = './utils/source-files/two-different-keyword.csv';
    const filename3 = 'two-different-keyword.csv';
    const different_keyword_data = {keyword:'Soleram Sendal',price_rules:'> Rp 62.000',discount_rules:'>= 3%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerAsOnlineSeller(new_user1);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // price monitoring
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(new_keyword_path, filename1);
    await addKeyword.validateSnackbarImportSuccess('2', '2');
    await priceMonitor.validateNotificationImportSuccess();
    await priceMonitor.searchKeyword(new_keyword_data1.keyword);
    await priceMonitor.validateKeywordResult(new_keyword_data1);
    await priceMonitor.searchKeyword(new_keyword_data2.keyword);
    await priceMonitor.validateKeywordResult(new_keyword_data2);
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(similar_keyword_path, filename2);
    await addKeyword.validateSnackbarImportSuccess('2', '2');
    await priceMonitor.validateNotificationImportSuccess();
    await priceMonitor.searchKeyword(similar_keyword_data1.keyword);
    await priceMonitor.validateKeywordResult(similar_keyword_data1);
    await priceMonitor.searchKeyword(similar_keyword_data2.keyword);
    await priceMonitor.validateKeywordResult(similar_keyword_data2);
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(different_keyword_path , filename3);
    await addKeyword.validateSnackbarImportSuccess('1', '2');
    await priceMonitor.validateNotificationImportPartialSuccess();
    await priceMonitor.searchKeyword(different_keyword_data.keyword);
    await priceMonitor.validateKeywordResult(different_keyword_data);
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateImportReachDailyLimit();
    await homePage.goToPriceMonitoringMenu();
    // click select all
    await priceMonitor.selectAndDeleteAllKeyword();
    await priceMonitor.confirmToBulkDeleteKeyword()
    await priceMonitor.searchKeyword(similar_keyword_data1.keyword);
    await priceMonitor.validateKeywordDeleted();
});

test('Validate import all failed keyword ( tags: @done-test-price @upload-keyword @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_NO_KEYWORD_EMAIL'];
    const password = process.env[env+'_FREE_NO_KEYWORD_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithInvalidFile();
});

test('Validate filter period price monitoring ( tags:@done-test-price @detail-summary @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_FREE_ALERTED_EMAIL'];
    const password = process.env[env+'_FREE_ALERTED_PASSWORD'];
    const data = {keyword:'Bohopanna silky pyjamas',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const summaries = {sales_estimation:'Rp 152.209.500',sold_goods:'1905',avg_prices:'Rp 79.900', avg_discount:'2%'}
    const start_date ='2023-05-12';
    const end_date = '2023-05-31';
    const range_value = '12 Mei - 31 Mei 2023';
    const graph_date_range = ['12 Mei','19 Mei','26 Mei'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.validateActiveKeyword(data);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.filterPeriod(start_date, end_date, range_value);
    // Keyword details
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    await keywordDetails.validateGraphDateRange(graph_date_range);
    await keywordDetails.validateKeywordDetailsSummaryCalculation(summaries);
});

test('Validate filter marketplace price monitoring ( tags:@done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_KEYWORD_EMAIL'];
    const password = process.env[env+'_DUMMY_KEYWORD_PASSWORD'];
    const data = {keyword:'Rucas Black Caviar',price_rules:'>= Rp 100.000',discount_rules:'> 50%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const shopee_summaries = {sales_estimation:'Rp 1.200.000',sold_goods:'1',avg_prices:'Rp 1.200.000', avg_discount:'0%'};
    const tokopedia_summaries = {sales_estimation:'Rp 2.694.000',sold_goods:'3',avg_prices:'Rp 898.000', avg_discount:'0%'};
    const no_marketplace_summaries = {sales_estimation:'Rp 0',sold_goods:'0',avg_prices:'Rp 0', avg_discount:'0%'};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.validateUserType('free');
    await priceMonitor.searchKeyword(data.keyword);
    await priceMonitor.clickLihatDetail();
    await keywordDetails.validateKeywordDetailsPageDefault();
    await keywordDetails.validateKeywordDetailsInformation(data);
    await keywordDetails.validateKeywordDetailsGraph();
    // filter by shopee
    await keywordDetails.filterByMarketplace('no marketplace');
    await keywordDetails.validateKeywordDetailsSummaryCalculation(no_marketplace_summaries);
    await keywordDetails.validateAllAlertedProductFilteredByMarketplace('no marketplace');
    await keywordDetails.filterByMarketplace('shopee');
    await keywordDetails.validateKeywordDetailsSummaryCalculation(shopee_summaries);
    await keywordDetails.validateAllAlertedProductFilteredByMarketplace('shopee');
    await keywordDetails.filterByMarketplace('tokopedia');
    await keywordDetails.validateKeywordDetailsSummaryCalculation(tokopedia_summaries);
    await keywordDetails.validateAllAlertedProductFilteredByMarketplace('tokopedia');
});

test('Validate import(semi colon delimiter) using new keyword, similar keyword, partial success keyword, and reach maximum daily quota limit ( tags: @done-test-price @price-monitoring @smoke-price-monitor-parallel @nightly-price-monitoring )', async ({page})=>
{
    // Test data
    const new_user1 = {name:randomizer.RandomName(), email: randomizer.RandomEmail(), phone: randomizer.RandomNewPhoneNumber(), password:process.env[env+'_FREE_NO_KEYWORD_PASSWORD'], businessName: randomizer.RandomBusinessName()}
    const new_keyword_path = './utils/source-files/sc-two-keyword-template.csv';
    const filename1 = 'sc-two-keyword-template.csv';
    const new_keyword_data1 = {keyword:'Bohopanna Baby Jump Suite Rock',price_rules:'> Rp 62.000',discount_rules:'>= 3%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const new_keyword_data2 = {keyword:'Bohopanna Baby jeans gentle',price_rules:'= Rp 62.000',discount_rules:'= 3%',freq_rules:'Mingguan',channel_rules:'tokopedia'};
    const similar_keyword_path = './utils/source-files/sc-similar-keyword.csv';
    const filename2 = 'sc-similar-keyword.csv';
    const similar_keyword_data1 = {keyword:'Bohopanna Baby Jump Suite Rock',price_rules:'<= Rp 72.000',discount_rules:'<= 30%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};
    const similar_keyword_data2 = {keyword:'Bohopanna Baby jeans gentle',price_rules:'< Rp 72.000',discount_rules:'= 20%',freq_rules:'Mingguan',channel_rules:'tokopedia'};
    const different_keyword_path = './utils/source-files/sc-two-different-keyword.csv';
    const filename3 = 'sc-two-different-keyword.csv';
    const different_keyword_data = {keyword:'Soleram Sendal',price_rules:'> Rp 62.000',discount_rules:'>= 3%',freq_rules:'Mingguan',channel_rules:'shopee & tokopedia'};

    test.slow();
    // Go to register page
    await registerPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerAsOnlineSeller(new_user1);
    await accountActivationPage.validateAccountActivationPage(await new_user1.email);
    await mailtrapPage.newVerifyEmail(await new_user1.email);
    await loginPage.goToLoginPage();
    await businessInfoPage.validateBusinessInfoPage('online seller');
    await businessInfoPage.skipBusinessInfo();
    await businessInfoPage.validateRedirectToMarketplaceConnectionFromBizInfo();
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // price monitoring
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(new_keyword_path, filename1);
    await addKeyword.validateSnackbarImportSuccess('2', '2');
    await priceMonitor.validateNotificationImportSuccess();
    await priceMonitor.searchKeyword(new_keyword_data1.keyword);
    await priceMonitor.validateKeywordResult(new_keyword_data1);
    await priceMonitor.searchKeyword(new_keyword_data2.keyword);
    await priceMonitor.validateKeywordResult(new_keyword_data2);
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(similar_keyword_path, filename2);
    await addKeyword.validateSnackbarImportSuccess('2', '2');
    await priceMonitor.validateNotificationImportSuccess();
    await priceMonitor.searchKeyword(similar_keyword_data1.keyword);
    await priceMonitor.validateKeywordResult(similar_keyword_data1);
    await priceMonitor.searchKeyword(similar_keyword_data2.keyword);
    await priceMonitor.validateKeywordResult(similar_keyword_data2);
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateUploadWithValidFile(different_keyword_path , filename3);
    await addKeyword.validateSnackbarImportSuccess('1', '2');
    await priceMonitor.validateNotificationImportPartialSuccess();
    await priceMonitor.searchKeyword(different_keyword_data.keyword);
    await priceMonitor.validateKeywordResult(different_keyword_data);
    await priceMonitor.clickAddKeywordButton();
    await addKeyword.validateImportReachDailyLimit();
    await homePage.goToPriceMonitoringMenu();
    await priceMonitor.searchKeyword(similar_keyword_data1.keyword);
    await priceMonitor.clickDeleteKeyword();
    await priceMonitor.confirmToDeleteKeyword(similar_keyword_data1.keyword)
    await priceMonitor.validateKeywordDeleted();
    await priceMonitor.searchKeyword('');
    await priceMonitor.selectAndDeleteAllKeyword();
    await priceMonitor.confirmToBulkDeleteKeyword()
});
