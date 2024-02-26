const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
let env = process.env.ENV;
let saaSDashboard, homePage, loginPage, journalPage, reportListPage, downloadHistoryPage

// paralel
// kalo bulan baru datanya kosong, hrus nambah data,
// nambah transaksi POS atau Katalok manual hrus pake akun : 
// ga ada depedency sama test lain
// staging
// @e2e_reporting_tools_staging_dekstop_paralel
// @serial_e2e_reporting_tools_staging_dekstop

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    journalPage = saaSDashboard.getAccountingJournalPage();
    reportListPage = saaSDashboard.getReportListPage();
    downloadHistoryPage = saaSDashboard.getReportDownloadHistoryPage();
});

test('Validate default daftar laporan page ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/validate default daftar laporan page.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.validateReportListPageTitle();
    await reportListPage.validateAllCategories();
});

test('Validate report history when no data ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/validate download report history when empty from sidebar submenu.txt
        - testcase/melaka/reporting tool/validate download report history when empty from daftar laporan page.txt
    */
    const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateDownloadHistoryPageTitle();
    await downloadHistoryPage.validateEmptyDownloadHistory();
    await homePage.goToListReportMenu();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateEmptyDownloadHistory();
});

test('Validate report history when has data ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/validate download report history when not empty from daftar laporan page.txt
        - testcase/melaka/reporting tool/validate download report history when not empty from sidebar submenu.txt
    */
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    let flag = process.env[env+'_NEW_SIDE_MENU'];
    if (flag === 'TRUE'){
        await homePage.goToListReportMenu();
        await reportListPage.clickLihatRiwayatDownloadButton();
    } else {
        await homePage.goToDownloadHistoryMenu();
    }

    await downloadHistoryPage.validateDownloadHistoryPageTitle();
    await downloadHistoryPage.validateDownloadHistoryHasData();
    await homePage.goToListReportMenu();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateDownloadHistoryHasData();
});

test('[This test no longer valid due to this epic PORT-177] Validate unverified user access report list page ( tags: )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/validate unverified user access laporan page.txt
    */
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToListReportMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToListReportMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate successfully download profit and loss report ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan laba rugi" when data is available.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const period = '2023-07';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadPNLReportButton();
    // accounting journal part
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateHighlight('profit_and_loss');
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.clickDetailsSummary();
    // click export pdf
    await journalPage.clickExportDetailsSummariesToPDF();
    await journalPage.validateExportToPDFSuccess();
});

test('Validate successfully download accounting journal report ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "jurnal akuntansi" when data is available.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const period = '2023-07';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadJournalReportButton();
    // accounting journal part
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateHighlight('journal');
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.clickExportToExcel();
});

test('Validate successfully download stock report as csv ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan persediaan" when data is available as .csv file.txt
    */

    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    const data = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockReportButton();
    await reportListPage.validateDownloadPopup('stock');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download stock report as xlsx ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan persediaan" when data is available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockReportButton();
    await reportListPage.validateDownloadPopup('stock');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download stock ages report as csv ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan umur stock persediaan" when data is available as .csv file.txt
    */

    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockAgeReportButton();
    await reportListPage.validateDownloadPopup('stock age');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download stock ages report as xlsx ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan umur stock persediaan" when data is available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}


    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockAgeReportButton();
    await reportListPage.validateDownloadPopup('stock age');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('[flaky] Validate successfully download sales report last 7 days as csv ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .csv file in last 7 days.txt
    */

        // kalo data kosong otomesen ini akan gagal
        // bikin aja transaksi di aku a ini entah pos atau pos sampai komplit

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}


    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales report last 7 days as xlsx ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .xlsx file in last 7 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales report last 30 days as csv ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .csv file in last 30 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales report last 30 days as xlsx ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .xlsx file in last 30 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales report in certain period as csv ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .csv file in certain period.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const start_date = '2023-08-01';
    const end_date = '2023-08-14';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales report in certain period as xlsx ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .xlsx file in certain period.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const start_date = '2023-08-01';
    const end_date = '2023-08-14';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales per item report last 7 days as csv ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .csv file in last 7 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales per item report last 7 days as xlsx ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .xlsx file in last 7 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales per item report last 30 days as csv ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .csv file in last 30 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}


    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);

});

test('Validate successfully download sales per item report last 30 days as xlsx ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .xlsx file in last 30 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}


    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);

});

test('Validate successfully download sales per item report in certain period as csv ( tags: @e2e_reporting_tools_staging_dekstop_paralel @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .csv file in certain period.txt
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .xlsx file in certain period.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const start_date = '2023-08-01';
    const end_date = '2023-08-14';
    const data = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate successfully download sales per item report in certain period as xlsx ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .xlsx file in certain period.txt
    */

   const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const start_date = '2023-08-01';
    const end_date = '2023-08-14';
    const data = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('Validate download sales report error no data ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is not available as .csv file.txt
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is not available as .xlsx file.txt
    */

   const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']}
   const start_date = '2023-08-07';
   const end_date = '2023-08-14';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
});

test('Validate download sales per item report error no data ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is not available as .csv file.txt
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is not available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']}
    const start_date = '2023-08-07';
    const end_date = '2023-08-14';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
});

test('Validate download stock report error no data ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan persediaan" when data is not available as .csv file.txt
        - testcase/melaka/reporting tool/user download "laporan persediaan" when data is not available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockReportButton();
    await reportListPage.validateDownloadPopup('stock');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();

});

test('Validate download stock ages report error no data ( tags: @melaka-report-tool @smoke-melaka-report-tool-parallel @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan umur stock persediaan" when data is not available as .csv file.txt
        - testcase/melaka/reporting tool/user download "laporan umur stock persediaan" when data is not available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_EMAIL_NO_CONNECTION'], password:process.env[env+'_PASSWORD_NO_CONNECTION']}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockAgeReportButton();
    await reportListPage.validateDownloadPopup('stock age');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateErrorNoData();
});

test('User download "jurnal akuntansi" when data is not available ( tags: @melaka-journal @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting-tool/user download "jurnal akuntansi" when data is not available.txt
    */

    const email = process.env[env+'_AJ_EMPTY_DATA_USERNAME'];
    const password = process.env[env+'_AJ_EMPTY_DATA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadPNLReportButton();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateEmptyDataPopup();
    await journalPage.clickAddNotesButton();
    await journalPage.validateDefaultFormManualEntry();
});

test('User download "laporan laba rugi" when data is not available ( tags: @melaka-journal @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting-tool/user download "laporan laba rugi" when data is not available.txt
    */

    const email = process.env[env+'_AJ_EMPTY_DATA_USERNAME'];
    const password = process.env[env+'_AJ_EMPTY_DATA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadJournalReportButton();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateEmptyDataPopup();
    await journalPage.clickAddNotesButton();
    await journalPage.validateDefaultFormManualEntry();
});

test('Validate successfully download multiple report at same period as csv ( tags: @melaka-report-tool @nightly-melaka-report-tool-parallel )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting-tool/validate download same report period.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const start_date = '2023-08-01';
    const end_date = '2023-08-14';
    const data = {}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    // await reportListPage.clickLihatRiwayatDownloadButton();
    // await downloadHistoryPage.validateLatestDownloadHistory(data);
});

// Single Job Nightly

test('E2E - Validate successfully download profit and loss report ( tags: @melaka-report-tool @nightly-melaka-report-tool-single)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan laba rugi" when data is available.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const period = '2023-07';
    const data = {category:'Keuangan', report_name:'Laporan Laba Rugi', period:'1 Jul 2023 - 31 Jul 2023'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadPNLReportButton();
    // accounting journal part
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateHighlight('profit_and_loss');
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.clickDetailsSummary();
    // click export pdf
    await journalPage.clickExportDetailsSummariesToPDF();
    await journalPage.validateExportToPDFSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download accounting journal report ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "jurnal akuntansi" when data is available.txt
    */

    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const period = '2023-07';
    const data = {category:'Keuangan', report_name:'Jurnal Akuntansi', period:'1 Jul 2023 - 31 Jul 2023'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadJournalReportButton();
    // accounting journal part
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateHighlight('journal');
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.clickExportToExcel();
    await homePage.goToListReportMenu();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download stock report as csv ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan persediaan" when data is available as .csv file.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Persediaan', report_name:'Laporan Persediaan', period:'today'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockReportButton();
    await reportListPage.validateDownloadPopup('stock');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download stock report as xlsx ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan persediaan" when data is available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Persediaan', report_name:'Laporan Persediaan', period:'today'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockReportButton();
    await reportListPage.validateDownloadPopup('stock');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download stock ages report as csv ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan umur stock persediaan" when data is available as .csv file.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Persediaan',report_name:'Umur Stok',period:'today'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockAgeReportButton();
    await reportListPage.validateDownloadPopup('stock age');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download stock ages report as xlsx ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan umur stock persediaan" when data is available as .xlsx file.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Persediaan',report_name:'Umur Stok',period:'today'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadStockAgeReportButton();
    await reportListPage.validateDownloadPopup('stock age');
    await reportListPage.validateStockDate();
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download sales report last 7 days as csv ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .csv file in last 7 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Penjualan',report_name:'Laporan Penjualan',period:'7 hari terakhir'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download sales report last 7 days as xlsx ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan" when data is available as .xlsx file in last 7 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Penjualan',report_name:'Laporan Penjualan',period:'7 hari terakhir'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesReportButton();
    await reportListPage.validateDownloadPopup('sales');
    await reportListPage.choosePeriodFilter('7 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});

test('E2E - Validate successfully download sales per item report last 30 days as xlsx ( tags: @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .xlsx file in last 30 days.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const data = {category:'Penjualan',report_name:'Laporan Penjualan per Barang',period:'30 hari terakhir'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('30 hari terakhir');
    await reportListPage.chooseFileExtentionFormat('.xlsx');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);

});

test('E2E - Validate successfully download sales per item report in certain period as csv ( tags: @serial_e2e_reporting_tools_staging_dekstop @melaka-report-tool @nightly-melaka-report-tool-single )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .csv file in certain period.txt
        - testcase/melaka/reporting tool/user download "laporan penjualan per barang" when data is available as .xlsx file in certain period.txt
    */

    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const start_date = '2023-08-01';
    const end_date = '2023-08-14';
    const period = '1 Agu 2023 - 14 Agu 2023'
    const data = {category:'Penjualan',report_name:'Laporan Penjualan per Barang',period:period}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToListReportMenu();
    await reportListPage.clickDownloadSalesPerItemReportButton();
    await reportListPage.validateDownloadPopup('sales per item');
    await reportListPage.choosePeriodFilter('Certain Period',start_date,end_date);
    await reportListPage.chooseFileExtentionFormat('.csv');
    await reportListPage.clickDownloadButtonOnPopup();
    await reportListPage.validateSnackbarSuccess();
    await reportListPage.clickLihatRiwayatDownloadButton();
    await downloadHistoryPage.validateLatestDownloadHistory(data);
});
