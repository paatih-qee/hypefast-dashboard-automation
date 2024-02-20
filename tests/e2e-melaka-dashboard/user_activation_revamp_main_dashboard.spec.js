const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

let saasDashboard, mainDashboardRevampPage, myOrderPage, accountingJournalPage, customerAnalysisDemographyPage, loginPage, inventoryStockPage, env

test.describe.configure({ mode: 'parallel' });

// less flaky
// dekstop semua
// runing di staging
// @e2e-activation-revamp-main-dashboard-dekstop-paralel

test.beforeEach(async({page}, testInfo) =>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    mainDashboardRevampPage = saasDashboard.getMainDashboardRevampPage();
    myOrderPage = saasDashboard.getMyOrderPage();
    accountingJournalPage = saasDashboard.getAccountingJournalPage();
    customerAnalysisDemographyPage = saasDashboard.getCustomerAnalysis_DemographyPage();
    loginPage = saasDashboard.getLoginPage();
    inventoryStockPage = saasDashboard.getInventoryStockPage();

    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Verified user validate all operation metrics redirection ( tags: @e2e-activation-revamp-main-dashboard-dekstop-paralel @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/User click Stok Habis, validate user redirect to inventory stock page with the sort "Ascending" in the stock column.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/User click Siap Dikirim, validate user redirect to my order page, Tab “To be shipped”.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/User click Butuh Resolusi, validate user redirect to my orders page, Tab “Needs resolution”.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/User click Hampir Habis, validate user redirect to to inventory stock page with the sort "Ascending" in the stock column.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/User click Stok Habis, validate user redirect to to inventory stock page with the sort "Ascending" in the stock column.txt
    */
   
    // login with verified account // default redirect to main dashboard
    await loginPage.loginWithPromotionAccount();
    await mainDashboardRevampPage.validateOperationMetricsElements();
    // perlu diproses
    await mainDashboardRevampPage.clickPerluDiproses();
    await mainDashboardRevampPage.validatePerluDiprosesRedirection();
    await mainDashboardRevampPage.goToMainDashboardPage();
    // siap dikirim
    await mainDashboardRevampPage.clickSiapDikirim();
    await mainDashboardRevampPage.validateSiapDikirimRedirection();
    await mainDashboardRevampPage.goToMainDashboardPage();
    // butuh resolusi
    await mainDashboardRevampPage.clickButuhResolusi();
    await mainDashboardRevampPage.validateButuhResolusiRedirection();
    await mainDashboardRevampPage.goToMainDashboardPage();
    // hampir habis
    await mainDashboardRevampPage.clickHampirHabis();
    await mainDashboardRevampPage.validateHampirHabisRedirection();
    await mainDashboardRevampPage.goToMainDashboardPage();
    // stok habis
    await mainDashboardRevampPage.clickStokHabis();
    await mainDashboardRevampPage.validateStokHabisRedirection();
});

test('Verified user validate operation metrics with null value ( tags: @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Operation Metrics section when having no data and dont connect to marketplace, validate order data will display 0.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Operation Metrics section when having no data and dont connect to marketplace, validate product data will display "-".txt 
    */
   
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await mainDashboardRevampPage.validateOperationMetricsElements();
    await mainDashboardRevampPage.validateOperationMetricsNullValue();
});

//Remove from smoke test because defect PORT-371
test('[Defect PORT-371] Verified user validate operation metrics value (order) is correct ( tags: @melaka-regression-md-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Validate Number of Orders need to be Processed is correct.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Validate Number of Orders Ready to Ship is correct.txt 
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Validate Number of Orders with Need Resolution is correct.txt 
    */
   
    await loginPage.loginWithPromotionAccount();
    await myOrderPage.directlyGoToMyOrderPage();
    let my_order_perlu_diproses_value = await myOrderPage.getNeedProcessingOrderValue();
    let my_order_siap_dikirim_value = await myOrderPage.getMenungguDikirimOrderValue();
    let my_order_butuh_resolusi_value = await myOrderPage.getButuhResolusiOrderValue();
    await mainDashboardRevampPage.goToMainDashboardPage();
    await mainDashboardRevampPage.validateOrderOperationMetricsValue(my_order_perlu_diproses_value, my_order_siap_dikirim_value, my_order_butuh_resolusi_value);

});

test('Verified user validate operation metrics value (product) is correct ( tags: @e2e-activation-revamp-main-dashboard-dekstop-paralel @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) =>
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Validate Number of Products with Low-Stock (product with 1 stocks) is correct.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10014] User see Operation Metrics on Dashboard Beranda Page/Validate Number of Products with Out-of-Stock is correct.txt 
    */
    await loginPage.loginWithPromotionAccount();
    await inventoryStockPage.goToStockPage();
    let inventory_stok_hampir_habis = await inventoryStockPage.getStockHampirHabisValue();
    let inventory_stok_habis = await inventoryStockPage.getStockHabisValue();
    await mainDashboardRevampPage.goToMainDashboardPage();
    await mainDashboardRevampPage.validateStockOperationMetricsValue(inventory_stok_hampir_habis, inventory_stok_habis);
});


test('Verified user validate business overview metrics redirection ( tags: @e2e-activation-revamp-main-dashboard-dekstop-paralel @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/User click Lihat Detail on total order, validate redirect to Order Saya page.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/User click Lihat Detail on Total Pemasukan, validate redirect to accounting journal page.txt
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/User click Lihat Detail on Total Pelanggan, validate redirect to Analisis Pelanggan page.txt
    */

   // login with verified account // default redirect to main dashboard
    await loginPage.loginWithPromotionAccount();
    await mainDashboardRevampPage.validateBusinessOverviewElements();
    // total order
    await mainDashboardRevampPage.clickLihatDetailTotalOrder();
    await mainDashboardRevampPage.validateTotalOrderRedirection();
    await mainDashboardRevampPage.goToMainDashboardPage();
    // total pemasukan
    await mainDashboardRevampPage.clickLihatDetailTotalPemasukan();
    await mainDashboardRevampPage.validateTotalPemasukanRedirection();
    await mainDashboardRevampPage.goToMainDashboardPage();
    // total pelanggan
    await mainDashboardRevampPage.clickLihatDetailTotalPelanggan();
    await mainDashboardRevampPage.validateTotalPelangganRedirection();
});

test('Verified user validate business overview metrics with null value ( tags: @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/Validate Total Order, Total Pemasukan, and Total Pelanggan when having no data and not connect to MP.txt
    */
   
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    await mainDashboardRevampPage.validateBusinessOverviewElements();
    await mainDashboardRevampPage.validateBusinessOverviewElementsNullValue();
});

test.skip('Verified user validate total order value ( tags: )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/Validate Total Order value is correct.txt
    */
   
    await loginPage.loginWithPromotionAccount();
    await myOrderPage.directlyGoToMyOrderPage();
    let my_order_finished_order_value = myOrderPage.getFinishedOrderValue();
    await mainDashboardRevampPage.goToMainDashboardPage();
    await mainDashboardRevampPage.validateTotalOrderValue(my_order_finished_order_value);
});

test.skip('Verified user validate total pemasukan value ( tags: )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/Validate Total Pemasukan value is correct.txt
    */
   
    await loginPage.loginWithPromotionAccount();
    await accountingJournalPage.goToAccountingJournalPage();
    let acc_journal_income_value = accountingJournalPage.getIncomeValue();
    await mainDashboardRevampPage.goToMainDashboardPage();
    await mainDashboardRevampPage.validateTotalPemasukanValue(acc_journal_income_value);
});

test.skip('Verified user validate total pelanggan value ( tags: )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10016] User see Business Overview Metric on Dashboard Beranda Page/Validate Total Pelanggan value is correct.txt
    */
   
    await loginPage.loginWithPromotionAccount();
    await customerAnalysisDemographyPage.goToCustomerAnalysis();
    let cust_analysis_total_cust_value = customerAnalysisDemographyPage.getDemographicProvinceOrder();
    await mainDashboardRevampPage.goToMainDashboardPage();
    await mainDashboardRevampPage.validateTotalPelangganValue(cust_analysis_total_cust_value);
});

test('User has data related Total Order, Total Pemasukan, and Total Pelanggan, validate graph are visible ( tags: @e2e-activation-revamp-main-dashboard-dekstop-paralel @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10017] User see Business Overview Graph on Dashboard Beranda Page/User has data related Total Order, Total Pemasukan, and Total Pelanggan, validate graph are visible.txt
    */

    await loginPage.loginWithPromotionAccount();
    // total order graph
    await mainDashboardRevampPage.clickTotalOrderRadioButton();
    await mainDashboardRevampPage.validateTotalOrderGraphIsVisible();
    // total pemasukan graph
    await mainDashboardRevampPage.clickTotalPemasukanRadioButton();
    await mainDashboardRevampPage.validateTotalPemasukanGraphIsVisible();
    // total pelanggan graph
    await mainDashboardRevampPage.clickTotalPelangganRadioButton();
    await mainDashboardRevampPage.validateTotalPelangganGraphIsVisible();
   
});

test('Validate Total Order, Total Pemasukan, and Total Pelanggan graph in no data state when user having no data and not connect to MP ( tags: @melaka-regression-md-parallel @smoke-test-melaka-main-dashboard-parallel )', async ({page}) => 
{
    /* Test Cases Link :
        - testcase/melaka/user-activation-revamp/[SAAS-10017] User see Business Overview Graph on Dashboard Beranda Page/Validate Total Order, Total Pemasukan, and Total Pelanggan graph in no data state when user having no data and not connect to MP.txt
    */

    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // total order graph
    await mainDashboardRevampPage.clickTotalOrderRadioButton();
    await mainDashboardRevampPage.validateTotalOrderGraphIsNull();
    // total pemasukan graph
    await mainDashboardRevampPage.clickTotalPemasukanRadioButton();
    await mainDashboardRevampPage.validateTotalPemasukanGraphIsNull();
    // total pelanggan graph
    await mainDashboardRevampPage.clickTotalPelangganRadioButton();
    await mainDashboardRevampPage.validateTotalPelangganGraphIsNull();
   
});
