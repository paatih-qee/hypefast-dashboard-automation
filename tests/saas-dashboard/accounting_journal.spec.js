const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    registerPage = saaSDashboard.getRegisterPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    loginPage = saaSDashboard.getLoginPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    journalPage = saaSDashboard.getAccountingJournalPage();
    reportListPage = saaSDashboard.getReportListPage();
    env = process.env.ENV;
});

test('Unverified access accounting journal ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial @melaka-parallel-production )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_UNVERIFIED_USER_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToAccountingJournalMenu();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToAccountingJournalMenu();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate marketplace connection popup ( tags: @check @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial @melaka-parallel-production )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateDisclaimerPopup();
    await journalPage.clickAgreeAndContinueDisclaimer();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateConnectionPopup();
    await journalPage.clickAddMarketplaceConnectionButton();
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist(); // Handle issue [Defect SAAS-5962]
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateConnectionPopup();
    await journalPage.clickAddNotesButton();
    // await journalPage.validateDefaultFormManualEntry(); not ready
});

test('Validate empty data popup ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial)', async ({page})=>
{
    const email = process.env[env+'_AJ_EMPTY_DATA_USERNAME'];
    const password = process.env[env+'_AJ_EMPTY_DATA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateDisclaimerPopup();
    await journalPage.clickAgreeAndContinueDisclaimer();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateEmptyDataPopup();
    await journalPage.clickAddNotesButton();
    await journalPage.validateDefaultFormManualEntry();
});

test('Validate accounting journal filter profit summary ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial)', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-03';
    const total_income = 'Rp 25.350.000';
    const total_expense = 'Rp 15.000.000';
    const profit = 'Rp 10.350.000';
    const data = {period:'Bulanan',total_income:total_income, nett_income:'Rp 350.000', gross_income:'Rp 350.000', income_deduction:'Rp 0', other_income:'Rp 25.000.000',
    total_expense:total_expense,hpp_expense:'Rp 5.000.000',ops_expense:'Rp 10.000.000',result_gross:'Rp 20.350.000',result_nett:'Rp 10.350.000',result_margin:'40.8%'}

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period);
    await journalPage.validatePeriodValue(period);
    await journalPage.validateSummaryTableIsProfit(total_income, total_expense, profit);
    // Check details summaries
    await journalPage.clickDetailsSummary();
    await journalPage.validateDetailsSummaryIsProfit(data,period);
});

test('Validate accounting journal filter draw summary ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-01';
    const total_income = 'Rp 15.000.000';
    const total_expense = 'Rp 15.000.000';
    const data = {period:'Bulanan',total_income:total_income, nett_income:'Rp 10.000.000', gross_income:'Rp 10.000.000', income_deduction:'Rp 0', other_income:'Rp 5.000.000',
    total_expense:total_expense,hpp_expense:'Rp 5.000.000',ops_expense:'Rp 10.000.000',result_gross:'Rp 10.000.000',result_nett:'Rp 0',result_margin:'-'}
    // SAAS-2624
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateSummaryTableIsDraw(total_income,total_expense);
    // Check details summaries Release #2
    await journalPage.clickDetailsSummary();
    await journalPage.validateDetailsSummaryIsDraw(data, period);
});

test('Validate accounting journal filter loss summary ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-02';
    const total_income = 'Rp 10.000.000';
    const total_expense = 'Rp 15.000.000';
    const loss= '-Rp 5.000.000';
    const data = {period:'Bulanan',total_income:total_income, nett_income:'Rp 5.000.000', gross_income:'Rp 5.000.000', income_deduction:'Rp 0', other_income:'Rp 5.000.000',
    total_expense:total_expense,hpp_expense:'Rp 5.000.000',ops_expense:'Rp 10.000.000',result_gross:'Rp 5.000.000',result_nett:'-Rp 5.000.000',result_margin:'-50%'}

    // SAAS-2624
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateSummaryTableIsLoss(total_income,total_expense,loss);
    // Check details summaries Release #2
    await journalPage.clickDetailsSummary();
    await journalPage.validateDetailsSummaryIsLoss(data,period);

});

test('Validate details order notes entry shopee marketplace ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';
    const entry_data_shopee = {index:5, marketplace:'shopee', store_name:'Shopee Dummy Order 2', entry_category_name:'Penjualan', label:'pemasukan', date:'31 Jul 2023', total_income_value:'Rp 500.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateEntryOnTableNew(entry_data_shopee)
    await journalPage.openOrderDetails(entry_data_shopee.index)
    // validate detail entry order shopee
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee);
    await journalPage.clickCloseOrderEntryDetails();
    await journalPage.openOrderDetails(entry_data_shopee.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee);
    await journalPage.clickDeleteOrderEntryDetails();
    await journalPage.clickCancelDeleteOrderEntryDetails();
    await journalPage.clickDeleteOrderEntryDetails();
    await journalPage.clickConfirmGoToMarketplaceOrderEntryDetails();
});

test('Validate details order notes entry tokopedia marketplace ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';
    // const order_index = 3;
    // const entry_category = {entry_type:'Order Income', entry_name:'Penjualan'}
    // const entry_values = {store:'tokopedia', total_value:'Rp 600.000'}
    const entry_data_tokped = {index:3, marketplace:'tokopedia', store_name:'Tokopedia Dummy Order 2', entry_category_name:'Penjualan', label:'pemasukan', date:'31 Jul 2023', total_income_value:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TOKOPEDIA-20230731', order_id:'22346', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    // const entry_data_shopee = {index:5, marketplace:'shopee', store_name:'Shopee Dummy Order 2', entry_category_name:'Penjualan', label:'pemasukan', date:'31 Jul 2023', total_income_value:'Rp 500.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateEntryOnTableNew(entry_data_tokped)
    await journalPage.openOrderDetails(entry_data_tokped.index)
    // validate detail entry order shopee
    await journalPage.validateOrderEntryDetailsNew(entry_data_tokped);
    await journalPage.clickCloseOrderEntryDetails();
    await journalPage.openOrderDetails(entry_data_tokped.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tokped);
    await journalPage.clickDeleteOrderEntryDetails();
    await journalPage.clickCancelDeleteOrderEntryDetails();
    await journalPage.clickDeleteOrderEntryDetails();
    await journalPage.clickConfirmGoToMarketplaceOrderEntryDetails();
});

test('Validate details order notes entry tiktok marketplace ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';
    const entry_data_tiktok= {index:1, marketplace:'tiktok', store_name:'Tiktok Dummy Order 2', entry_category_name:'Penjualan', label:'pemasukan', date:'31 Jul 2023', total_income_value:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateEntryOnTableNew(entry_data_tiktok)
    await journalPage.openOrderDetails(entry_data_tiktok.index)
    // validate detail entry order shopee
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok);
    await journalPage.clickCloseOrderEntryDetails();
    await journalPage.openOrderDetails(entry_data_tiktok.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok);
    await journalPage.clickDeleteOrderEntryDetails();
    await journalPage.clickCancelDeleteOrderEntryDetails();
    await journalPage.clickDeleteOrderEntryDetails();
    await journalPage.clickConfirmGoToMarketplaceOrderEntryDetails();
});

test('Validate form submission accounting journal ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const entry_data = {category:'Penjualan', input:'5000000', notes:'Submission Validation', value:'Rp 5.000.000'};
    // SAAS-2617
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    // click add new notes
    await journalPage.addNewEntries();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    // validate cancel without mandatory field add new entry
    await journalPage.clickCancelEntryButton();
    // click add new notes
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    // validate select all category
    await journalPage.validateSelectAllCategories();
    // fill all mandatory field
    const category = await journalPage.chooseRandomCategories();
    // todo
    await journalPage.validateFillAllMandatoryFormManualEntry(entry_data);
    //  NOT READY for KF Release
    // validate cancel with mandatory field add new entry
    // await journalPage.clickCancelEntryButton();
    // await journalPage.validateConfirmCancelEntryPopop();
    // // validate confirmation popup lanjutkan
    // await journalPage.clickConfirmContinueEntryButton();
    // // validate cancel with mandatory field add new entry
    // await journalPage.clickCancelEntryButton();
    // await journalPage.validateConfirmCancelEntryPopop();
    // // validate confirmation popup delete
    // await journalPage.clickConfirmDeleteEntryButton();
});

test('Validate submit edit and delete manual notes entry ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const categories = await journalPage.chooseRandomCategories();
    const entry_data = {category:categories[0], category_type:categories[1], input:'5000555', notes:'CRUD manual entry', value:'Rp 5.000.555', date:''};
    const edited_categories = await journalPage.chooseRandomCategories();
    const edited_entry_data = {category:edited_categories[0], category_type:edited_categories[1], input:'6000666', notes:'CRUD manual entry edited'+ await randomizer.RandomName(), value:'Rp 6.000.666', date:''};

    // SAAS-2617
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    // click add new notes
    await journalPage.addNewEntries();
    // fill all mandatory field
    await journalPage.validateFillAllMandatoryFormManualEntry(entry_data);
    // submit new entry
    await journalPage.clickSaveEntryButton();
    await journalPage.validateAddEntrySuccess();
    await journalPage.validatePreviousCategoryStillExist(entry_data.category);
    await journalPage.backToCatatanKeuanganViaBreadcrum();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.confirmDisclaimerIfExist(); // Handle issue [Defect SAAS-5962]
    await journalPage.accJournalCheckFinancingBannerAndClose();
    // validate details entry
    await journalPage.validateManualEntryDetails(entry_data);
    // edit manual entry
    await journalPage.clickChangeManualEntryDetails();
    await journalPage.validateExisitingFormManualEntry(entry_data);
    await journalPage.EditFormManualEntry(edited_entry_data);
    // validate details entry
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateManualEntryDetails(edited_entry_data);
    // validate delete
    await journalPage.clickDeleteManualEntryDetails();
    await journalPage.clickConfirmDeleteManualEntryDetails();
    // validate details entry
    await journalPage.validateDeletedManualEntryDetails(edited_entry_data);
});

test('Change note source when all mandatory field is filled( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    const category = await journalPage.chooseRandomCategories();
    await journalPage.validateFillAllMandatoryFormManualEntry(entry_data);
    // change note source without saving current input
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.confirmChangeNoteSourceWithoutSaveCurrentInput();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    // change and input manual entry
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('manual');
    await journalPage.validateNoteSource('manual');
    await journalPage.validateFillAllMandatoryFormManualEntry(entry_data);
    // change note source and saving current input
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.confirmChangeNoteSourceAndSaveCurrentInput();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
});

test('Change note source when NOT all mandatory field is filled and before upload file ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    // validate change source modal
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('manual');
    await journalPage.validateNoteSource('manual');
});

test('Change note source when after upload file( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.validateInstruction('shopee');
    await journalPage.uploadOrderEntriesFile('shopee');
    await journalPage.notSetGlobalCOGS();
    await journalPage.validateUploadSuccess();
    // change note source without saving current input
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.confirmChangeNoteSourceWithoutSaveCurrentInput();
    await journalPage.changeNoteSource('manual');
    await journalPage.validateNoteSource('manual');
    // change and upload order entries file
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.validateInstruction('shopee');
    await journalPage.uploadOrderEntriesFile('shopee');
    await journalPage.notSetGlobalCOGS();
    await journalPage.validateUploadSuccess();
    // change note source and saving current input
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.confirmChangeNoteSourceAndSaveCurrentInput();
    await journalPage.changeNoteSource('manual');
    await journalPage.validateNoteSource('manual');
});

test('Validate form upload instructions( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial)', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('melaka');
    await journalPage.validateInstruction('melaka');
    await journalPage.chooseMarketplace('tiktok');
    await journalPage.validateInstruction('tiktok');
    await journalPage.chooseMarketplace('shopee');
    await journalPage.validateInstruction('shopee');
});

test('Validate download melaka template( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial)', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('melaka');
    // Download
    await journalPage.clickDownload();
    await journalPage.validateDownloadSuccess();
});

test('Import entries data with wrong format file( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('tiktok');
    await journalPage.validateInstruction('tiktok');
    await journalPage.uploadOrderEntriesFile('shopee');
    await journalPage.validateWrongFormatFile();
    await journalPage.chooseMarketplace('shopee');
    await journalPage.validateInstruction('shopee');
    await journalPage.uploadOrderEntriesFile('shopee');
    await journalPage.uploadOrderEntriesFile('tiktok');
    await journalPage.validateWrongFormatFile();
});

test('Import entries data with wrong content file( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('tiktok');
    await journalPage.validateInstruction('tiktok');
    await journalPage.uploadOrderEntriesFile('tiktok_wrong_file');
    await journalPage.validateWrongContentFile();
    await journalPage.chooseMarketplace('shopee');
    await journalPage.validateInstruction('shopee');
    await journalPage.uploadOrderEntriesFile('shopee_wrong_file');
    await journalPage.validateWrongContentFile();
});

test('Successfully import shopee data and set cogs by fix amount( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const cogs_data = {};
    const amount = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('shopee');
    await journalPage.validateInstruction('shopee');
    await journalPage.uploadOrderEntriesFile('shopee');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.setGlobalCOGS(cogs_data, 'fix amount', amount);
    await journalPage.validateAddEntrySuccess();
});

test('Successfully import shopee data and set cogs by percentage( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const percentage = '';
    const cogs_data = {};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('shopee');
    await journalPage.validateInstruction('shopee');
    await journalPage.uploadOrderEntriesFile('shopee');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.setGlobalCOGS(cogs_data, 'percentage', percentage);
    await journalPage.validateAddEntrySuccess();
});

test('Successfully import tiktok data by fix amount( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const cogs_data = {};
    const amount = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('tiktok');
    await journalPage.validateInstruction('tiktok');
    await journalPage.uploadOrderEntriesFile('tiktok');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.setGlobalCOGS(cogs_data, 'fix amount', amount);
    await journalPage.validateAddEntrySuccess();
});

test('Successfully import tiktok data by fix percentage( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const cogs_data = {};
    const percentage = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('tiktok');
    await journalPage.validateInstruction('tiktok');
    await journalPage.uploadOrderEntriesFile('tiktok');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.setGlobalCOGS(cogs_data, 'percentage', percentage);
    await journalPage.validateAddEntrySuccess();
});

test('Successfully import tokopedia data by fix amount( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const cogs_data = {};
    const amount = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('tokopedia');
    await journalPage.validateInstruction('tokopedia');
    await journalPage.uploadOrderEntriesFile('tokopedia');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.setGlobalCOGS(cogs_data, 'fix amount', amount);
    await journalPage.validateAddEntrySuccess();
});

test('Successfully import tokopedia data by percentage( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];
    const cogs_data = {};
    const percentage = '';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('tokopedia');
    await journalPage.validateInstruction('tokopedia');
    await journalPage.uploadOrderEntriesFile('tokopedia');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.setGlobalCOGS(cogs_data, 'percentage', percentage);
    await journalPage.validateAddEntrySuccess();
});

test('Successfully import melaka data( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    await journalPage.clickChangeNoteSourceLink();
    await journalPage.changeNoteSource('import');
    await journalPage.validateNoteSource('import');
    await journalPage.chooseMarketplace('melaka');
    await journalPage.validateInstruction('melaka');
    await journalPage.uploadOrderEntriesFile('melaka');
    await journalPage.validateUploadSuccess();
    await journalPage.clickSaveEntryButton();
    await journalPage.validateAddEntrySuccess();
});

test('Validate add hpp when has NO product with cogs 0 ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = ''; // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // choose hpp categories
    await journalPage.chooseCategories('Harga Pokok Penjualan');
    // validate entry without product field
    await journalPage.validateFormManualEntryWithoutProduct();
});

test('Validate add hpp when has product with cogs 0 ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_STOCK_IN_USERNAME'];
    const password = process.env[env+'_AJ_STOCK_IN_PASSWORD'];
    const period = ''; // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // choose hpp categories
    await journalPage.chooseCategories('Harga Pokok Penjualan');
    // validate form with product field
    await journalPage.validateFormManualEntryWithProduct();
});

test('Validate submit edit and delete hpp stock in entry without set cogs ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_STOCK_IN_USERNAME'];
    const password = process.env[env+'_AJ_STOCK_IN_PASSWORD'];
    const period = ''; // to do
    const base_price = ''; //to do
    const products_data = {date_stock_in:'', product_name:'', product_variant_name:'', product_variant_sku:'', product_total_stock_in:''} // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // choose hpp categories
    await journalPage.chooseCategories('Harga Pokok Penjualan');
    // validate form with product field
    await journalPage.validateFormManualEntryWithProduct();
    // validate product list
    await journalPage.clickChooseProduct();
    await journalPage.validateProductWithoutCOGSDisplayed(products_data);
    await journalPage.chooseProductWithoutCOGS();
    await journalPage.validateProductSelectedOnForm(products_data.product_variant_name);
    // submit
    await journalPage.clickSaveEntryButton();
    // skip set cogs
    await journalPage.validateConfirmSetCOGSSelectedProduct(products_data, base_price);
    await journalPage.clickContinueWithoutSaveCOGSSelectedProduct();
    await journalPage.validateAddEntrySuccess();
});

test('Validate export accounting journal entries as xlsx ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07'; // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.clickExportToExcel();
});

test('Validate export accounting journal summaries as pdf ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    // open detail summary
    await journalPage.clickDetailsSummary();
    // click export pdf
    await journalPage.clickExportDetailsSummariesToPDF();
    await journalPage.validateExportToPDFSuccess();
});

test('View details hpp stock-in entries ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = ''; // to do
    const entry_data = {date:'', product_variant_name:'', value:''};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateAccountingJournalPage();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    // validate detail entry
    await journalPage.validateStockInEntryDetails(entry_data);
});

test('Validate details manual notes entry ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-03';
    const entry_data = {category:'Upah Pegawai',category_type:'Pengeluaran', date:'28 Mar 2023', notes:'Dummy Maret Profit upah', value:'Rp 5.000.000'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateAccountingJournalPage();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    // validate detail entry
    await journalPage.validateManualEntryDetails(entry_data);
});

test('Validate new feature accounting journal indicator ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_AJ_NEW_USERNAME'];
    const password = process.env[env+'_AJ_NEW_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.verifyNewMenuIndicator();
});

test('Validate disclaimer for new user ( tags: @melaka-journal @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    // Test data
    new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Verified user
    await homePage.clickEditProfileMenu();
    await editProfilePage.verifyUnverifiedAccount(new_user);
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to accounting journal
    await loginPage.goToLoginPage();
    await homePage.goToAccountingJournalMenu();
    // see disclaimer popup
    await journalPage.validateDisclaimerPopup();
    await journalPage.clickAgreeAndContinueDisclaimer();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateConnectionPopup();
    await journalPage.clickAddMarketplaceConnectionButton();
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist(); //Handle issue [Defect SAAS-5962]
    await journalPage.accJournalCheckFinancingBannerAndClose();
    // not see disclaimer popup
    await journalPage.validateConnectionPopup();
});

test('[Defect SAAS-5962] Validate disclaimer for new user ( tags: @melaka-journal @melaka-regression-accjur-serial )', async ({page})=>
{
    // Test data
    new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    await homePage.checkNotificationReminder();
    await homePage.checkFinancingBannerAndClose();
    // Verified user
    await homePage.clickEditProfileMenu();
    await editProfilePage.verifyUnverifiedAccount(new_user);
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to accounting journal
    await loginPage.goToLoginPage();
    await homePage.goToAccountingJournalMenu();
    // see disclaimer popup
    await journalPage.validateDisclaimerPopup();
    await journalPage.clickAgreeAndContinueDisclaimer();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validateConnectionPopup();
    await journalPage.clickAddMarketplaceConnectionButton();
    await homePage.goToAccountingJournalMenu();
    // not see disclaimer popup
    await journalPage.validateConnectionPopup();
});

test('Validate accounting journal summaries details when no ops expense ( tags: @melaka-journal @melaka-regression-accjur-serial @melaka-smoke-test-accjur-serial )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-04';
    const period_week = '2023-W14';
    const hint = 'Mulai Senin, 03 April - Minggu, 09 April 2023';
    const total_income = 'Rp 15.500.000';
    const total_expense = 'Rp 10.500.000';
    const profit= 'Rp 5.000.000';
    const data = {period:'Mingguan',total_income:total_income, nett_income:'Rp 15.500.000', gross_income:'Rp 15.500.000', income_deduction:'Rp 0', other_income:'Rp 0',
    total_expense:total_expense,hpp_expense:'Rp 10.500.000',ops_expense:'Rp 0',result_gross:'Rp 5.000.000',result_nett:'-',result_margin:'-'}

    // SAAS-2624
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    //await journalPage.filterPeriodByMonth(period)
    // SAAS-2623
    await journalPage.filterPeriodByWeek(period_week,hint);
    // await journalPage.validatePeriodValue(period_week);

    await journalPage.validateSummaryTableIsProfit(total_income,total_expense,profit);
    // Check details summaries Release #2
    await journalPage.clickDetailsSummary();
    await journalPage.validateDetailsSummaryIsNoOpsValue(data,period,hint);
});

// Skeleton for multiple connection
test('Validate sales and sales discounts accounting journal summaries details for multi connection ( tags: @melaka-multi-connection-journal )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';
    // entry data tiktok 2
    const entry_data_tiktok_sales_expense2= {index:0, marketplace:'tiktok', store_name:'Tiktok Dummy Order 2', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 50.000', label:'Pengeluaran', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_tiktok_sales_income2= {index:1, marketplace:'tiktok', store_name:'Tiktok Dummy Order 2', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 600.000', label:'Pemasukan', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    // entry data tokopedia 2
    const entry_data_tokopedia_sales_expense2= {index:2, marketplace:'tokopedia', store_name:'Tokopedia Dummy Order 2', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 50.000', label:'Pengeluaran', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TOKOPEDIA-20230731', order_id:'22346', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_tokopedia_sales_income2= {index:3, marketplace:'tokopedia', store_name:'Tokopedia Dummy Order 2', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 600.000', label:'Pemasukan', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TOKOPEDIA-20230731', order_id:'22346', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    // entry data shopee 2
    const entry_data_shopee_sales_expense2= {index:4, marketplace:'shopee', store_name:'Shopee Dummy Order 2', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 20.000', label:'Pengeluaran', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_shopee_sales_income2= {index:5, marketplace:'shopee', store_name:'Shopee Dummy Order 2', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 500.000', label:'Pemasukan', date:'31 Jul 2023', total_income:'Rp 500.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    // entry data tiktok 1
    const entry_data_tiktok_sales_expense= {index:6, marketplace:'tiktok', store_name:'Tiktok Dummy Order', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 50.000', label:'Pengeluaran', date:'30 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_tiktok_sales_income= {index:7, marketplace:'tiktok', store_name:'Tiktok Dummy Order', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 600.000', label:'Pemasukan', date:'30 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    // entry data tokopedia 1
    const entry_data_tokopedia_sales_expense= {index:8, marketplace:'tokopedia', store_name:'Tokopedia Dummy Order', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 50.000', label:'Pengeluaran', date:'30 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TOKOPEDIA-20230731', order_id:'22346', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_tokopedia_sales_income= {index:10, marketplace:'tokopedia', store_name:'Tokopedia Dummy Order', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 600.000', label:'Pemasukan', date:'30 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TOKOPEDIA-20230731', order_id:'22346', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    // entry data shopee 1
    const entry_data_shopee_sales_expense= {index:9, marketplace:'shopee', store_name:'Shopee Dummy Order', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 20.000', label:'Pengeluaran', date:'30 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_shopee_sales_income= {index:11, marketplace:'shopee', store_name:'Shopee Dummy Order', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 500.000', label:'Pemasukan', date:'30 Jul 2023', total_income:'Rp 500.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    // validate detail entry expense order tiktok 2
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_expense2)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_expense2.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_expense2);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order tiktok 2
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_income2)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_income2.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_income2);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry expense order tokopedia 2
    await journalPage.validateEntryOnTableNew(entry_data_tokopedia_sales_expense2)
    await journalPage.openOrderDetails(entry_data_tokopedia_sales_expense2.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tokopedia_sales_expense2);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order tokopedia 2
    await journalPage.validateEntryOnTableNew(entry_data_tokopedia_sales_income2)
    await journalPage.openOrderDetails(entry_data_tokopedia_sales_income2.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tokopedia_sales_income2);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry expense order shopee 2
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_expense2)
    await journalPage.openOrderDetails(entry_data_shopee_sales_expense2.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_expense2);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order shopee 2
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_income2)
    await journalPage.openOrderDetails(entry_data_shopee_sales_income2.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_income2);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry expense order tiktok 1
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_expense)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order tiktok 1
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_income)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry expense order tokopedia 1
    await journalPage.validateEntryOnTableNew(entry_data_tokopedia_sales_expense)
    await journalPage.openOrderDetails(entry_data_tokopedia_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tokopedia_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order tokopedia 1
    await journalPage.validateEntryOnTableNew(entry_data_tokopedia_sales_income)
    await journalPage.openOrderDetails(entry_data_tokopedia_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tokopedia_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry expense order shopee 1
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_expense)
    await journalPage.openOrderDetails(entry_data_shopee_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order shopee 1
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_income)
    await journalPage.openOrderDetails(entry_data_shopee_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
});

test('Validate entry data for shopee order still shown when shopee account status is expired ( tags: @melaka-multi-connection-journal )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';
    // entry data shopee
    const entry_data_shopee_sales_expense= {index:4, marketplace:'shopee', store_name:'Shopee Dummy Order', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 20.000', label:'Pengeluaran', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_shopee_sales_income= {index:5, marketplace:'shopee', store_name:'Shopee Dummy Order', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 500.000', label:'Pemasukan', date:'31 Jul 2023', total_income:'Rp 500.000', promotion_name:'', deduction:'- Rp 20.000', invoice_id:'', order_id:'22345', profit:'+ Rp 10.000,00', stock:'2 Produk'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    // validate detail entry expense order shopee
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_expense)
    await journalPage.openOrderDetails(entry_data_shopee_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order shopee
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_income)
    await journalPage.openOrderDetails(entry_data_shopee_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
    // Update status connection of shopee become expired
    // TODO Update status connection of shopee become expired via API
    // validate detail entry expense order shopee
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_expense)
    await journalPage.openOrderDetails(entry_data_shopee_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order shopee
    await journalPage.validateEntryOnTableNew(entry_data_shopee_sales_income)
    await journalPage.openOrderDetails(entry_data_shopee_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_shopee_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
});

test('Validate entry data for tiktok order still shown when tiktok account status is expired ( tags: @melaka-multi-connection-journal )', async ({page})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    const period = '2023-07';
    // entry data tiktok
    const entry_data_tiktok_sales_expense= {index:0, marketplace:'tiktok', store_name:'Tiktok Dummy Order', entry_category_type:'Order Expense', entry_category_name:'Potongan Penjualan', total_expense_value:'Rp 50.000', label:'Pengeluaran', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};
    const entry_data_tiktok_sales_income= {index:1, marketplace:'tiktok', store_name:'Tiktok Dummy Order', entry_category_type:'Order Income', entry_category_name:'Penjualan', total_income_value:'Rp 600.000', label:'Pemasukan', date:'31 Jul 2023', total_income:'Rp 600.000', promotion_name:'', deduction:'- Rp 50.000', invoice_id:' TIKTOK-20230731', order_id:'22347', profit:'+ Rp 10.000,00', stock:'2 Produk'};

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.confirmDisclaimerIfExist();
    await journalPage.accJournalCheckFinancingBannerAndClose();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    // validate detail entry expense order tiktok
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_expense)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order tiktok
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_income)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
    // Update status connection of shopee become expired
    // TODO UPDATE STATUS CONNECTION OF TIKTOK BECOME EXPIRED VIA API
    // validate detail entry expense order tiktok
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_expense)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_expense.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_expense);
    await journalPage.clickCloseOrderEntryDetails();
    // validate detail entry income order tiktok
    await journalPage.validateEntryOnTableNew(entry_data_tiktok_sales_income)
    await journalPage.openOrderDetails(entry_data_tiktok_sales_income.index)
    await journalPage.validateOrderEntryDetailsNew(entry_data_tiktok_sales_income);
    await journalPage.clickCloseOrderEntryDetails();
});
