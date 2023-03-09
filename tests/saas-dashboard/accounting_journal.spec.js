const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    journalPage = saaSDashboard.getAccountingJournalPage();
    env = process.env.ENV;
});

test('Validate new feature accounting journal indicator ( tags: @melaka-journal @melaka-regression-register-parallel @melaka-mobile-smoke-test-parallel )', async ({page})=>
{
    const email = process.env[env+'_AJ_NEW_USERNAME'];
    const password = process.env[env+'_AJ_NEW_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.verifyNewMenuIndicator();
});

test('Unverified access accounting journal ( tags: @melaka-journal )', async ({page})=>
{
    await loginPage.goToLoginPage();
    await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
    await homePage.goToAccountingJournalMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.backToBerandaFromUnverifiedPopupNotification();
    await homePage.goToAccountingJournalMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

test('Validate disclaimer for new user ( tags: @melaka-journal )', async ({page})=>
{
    // Test data
    new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to register page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToRegisterPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    // Verified user
    await homePage.clickEditProfileMenu();
    await editProfilePage.verifyUnverifiedAccount(new_user);
    await mailtrapPage.verifyEmail(await new_user.email);
    // Go to accounting journal
    await loginPage.goToLoginPage();
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateDisclaimerPopup();
    await journalPage.clickAgreeAndContinueDisclaimer();
    await journalPage.validateConnectionPopup();
});

test('Validate marketplace connection popup ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_EMAIL_NO_CONNECTION'];
    const password = process.env[env+'_PASSWORD_NO_CONNECTION'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateConnectionPopup();
    await journalPage.clickAddMarketplaceConnectionButton();
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateConnectionPopup();
    await journalPage.clickAddNotesButton();
    await journalPage.validateDefaultFormManualEntry();
});

test('Validate empty data popup ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_EMPTY_DATA_USERNAME'];
    const password = process.env[env+'_AJ_EMPTY_DATA_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.verifyNoNewMenuIndicator();
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateEmptyDataPopup();
    await journalPage.clickAddNotesButton();
    await journalPage.validateDefaultFormManualEntry();
});

test('Validate accounting journal filter profit summary ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_USERNAME'];
    const password = process.env[env+'_DUMMY_PASSWORD'];
    const period = ''; // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateAccountingJournalPage();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateSummaryTableIsProfit();
});

test('Validate accounting journal filter draw summary ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_USERNAME'];
    const password = process.env[env+'_DUMMY_PASSWORD'];
    const period = ''; // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateAccountingJournalPage();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateSummaryTableIsDraw();
});

test('Validate accounting journal filter loss summary ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_DUMMY_USERNAME'];
    const password = process.env[env+'_DUMMY_PASSWORD'];
    const period = ''; // to do

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.goToAccountingJournalMenu();
    await journalPage.validateAccountingJournalPage();
    await journalPage.validatePeriodValue();
    await journalPage.filterPeriodByMonth(period)
    await journalPage.validatePeriodValue(period);
    await journalPage.validateSummaryTableIsLoss();

});

test('Validate details manual notes entry ( tags: @melaka-journal )', async ({page})=>
{
    // TO DO
});

test('Validate details order notes entry ( tags: @melaka-journal )', async ({page})=>
{
    // TO DO
});

test('Validate form submission accounting journal ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.verifyNoNewMenuIndicator();
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    // validate cancel without mandatory field add new entry
    await journalPage.clickCancelEntryButton();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // validate new entry default
    await journalPage.validateDefaultFormManualEntry();
    // validate select all category
    await journalPage.validateSelectAllCategories();
    // fill all mandatory field
    const category = await journalPage.chooseRandomCategories();
    await journalPage.validateFillAllMandatoryFormManualEntry(category);
    // validate cancel with mandatory field add new entry
    await journalPage.clickCancelEntryButton();
    // validate confirmation popup batalkan
    // validate confirmation save entry
    // validate new entries
});

test('Validate submit edit and delete manual notes entry ( tags: @melaka-journal )', async ({page})=>
{
    const email = process.env[env+'_AJ_SUBMISSION_USERNAME'];
    const password = process.env[env+'_AJ_SUBMISSION__PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    await homePage.verifyNoNewMenuIndicator();
    await homePage.goToAccountingJournalMenu();
    // click add new notes
    await journalPage.validateAccountingJournalPage();
    await journalPage.clickAddNewNotesButton();
    // fill all mandatory field
    const category = await journalPage.chooseRandomCategories();
    await journalPage.validateFillAllMandatoryFormManualEntry(category);
    // submit new entry
    await journalPage.clickSaveEntryButton();
    // to do validate details
    // edit
    // delete
});
