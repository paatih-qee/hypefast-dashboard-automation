const { test } = require('@playwright/test');
const { SaaSDashboard } = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const env = process.env.ENV;

let saaSDashboard, registerPage, loginPage, editProfilPage, editProfilChangeEmail, homePage, mailtrapPage, shopMonitorListPage, shopMonitorDetailPage, inventoryStockPage;

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async ({ page }, testInfo) => {
  console.log(`Running ${testInfo.title}`);
  console.log(`Worker : ${testInfo.parallelIndex}`);
  saaSDashboard = new SaaSDashboard(page);
  loginPage = saaSDashboard.getLoginPage();
  editProfilPage = saaSDashboard.getEditProfilePage();
  editProfilChangeEmail = saaSDashboard.getChangeEmailPage();
  homePage = saaSDashboard.getHomePage();
  shopMonitorListPage = saaSDashboard.getShopMonitoringListPage();
  shopMonitorDetailPage = saaSDashboard.getShopMonitoringDetailPage();
  registerPage = saaSDashboard.getRegisterPage();
  mailtrapPage = saaSDashboard.getMailtrapPage();
  inventoryStockPage = saaSDashboard.getInventoryStockPage();
});

// Open on Mobile Web
test('When user access Shop Monitoring page from mobile web then user see blanket and see main dashboard page after click Kembali ke Beranda ( tags: @shop-monitoring)', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await inventoryStockPage.validateShowPopupBlanket();
  await inventoryStockPage.clickPopupBlanketButton();
});

// Unverified User
test('No access to Shop Monitoring when user unverified ( tags: @shop-monitoring )', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await homePage.seeUnverifiedPopupNotification();
  await homePage.backToBerandaFromUnverifiedPopupNotification();
});

// Already Have Access but Changing Email
test('User have access to Shop Monitoring then user change to the another email and verify again ( tags: @shop-monitoring )', async ({ page }) => {
  let update_email_data = { email: randomizer.RandomEmail() };
  test.slow();
  // >> Initial Login with Right Access
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop1@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorList.verifyShopMonitoringPageList();
  // >> Change to Another Email
  await homePage.clickEditProfileMenu();
  await editProfilPage.clickUbahEmailButton();
  await editProfilChangeEmail.successUpdateEmail(update_email_data);
  await editProfilPage.verifyEmailSuccesUpdated(update_email_data);
  // >> Will See Unverified Popup
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await homePage.seeUnverifiedPopupNotification();
  await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
  await mailtrapPage.verifyEmail(update_email_data);
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(update_email_data, 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  //  >> Change Email to Default Email
  await homePage.clickEditProfileMenu();
  await editProfilPage.clickUbahEmailButton();
  await editProfilChangeEmail.successUpdateEmail('test_shop1@sdet.id');
  await editProfilPage.verifyEmailSuccesUpdated('test_shop1@sdet.id');
  await mailtrapPage.verifyEmail(update_email_data);
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop1@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
});

// Tidak punya toko yang dipantau || masih memiliki kuota untuk add shop, akan melihat add shop button
test('Verified user does not have a monitored shop and shop quota is sufficient, then user will see add shop button ( tags: @shop-monitoring )', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.verifySeeAddButton();
});

// Empty URL Shop
test('Getting error message when user fill empty URL link and save button will be disabled ( tags: @shop-monitoring )', async ({ page }) => {
  const emptyShopUrl = 'https://tokopedia.co.id/takadatoko';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(emptyShopUrl);
  await shopMonitorListPage.verifyEmptyUrlNewShop();
});

// Invalid URL Shop
test('Getting error message when user fill invalid URL link and save button will be disabled ( tags: @shop-monitoring )', async ({ page }) => {
  const invalidShopUrl = 'http:/tokopedia.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(invalidShopUrl);
  await shopMonitorListPage.verifyInvalidUrlNewShop();
});

// Not Found URL Shop
test('Getting error message when user fill not found URL link shop and save button will be disabled ( tags: @shop-monitoring )', async ({ page }) => {
  const notFoundShopUrl = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(notFoundShopUrl);
  await shopMonitorListPage.verifyCantFoundUrlNewShop();
});

// Valid Url Shop - Shopee
test('Automap marketplace when user fill valid URL link and save button will be enabled - shopee ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateFirstSyncInProgress(); //sync in progress, wto 15s, reload
  await shopMonitorListPage.validateFirstSyncSuccess(); // verify by sync status
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});
// Valid Url Shop - Tokopedia
test('Automap marketplace when user fill valid URL link and save button will be enabled - tokopedia ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateFirstSyncInProgress(); //sync in progress, wto 15s, reload
  await shopMonitorListPage.validateFirstSyncSuccess(); // verify by sync status
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// Have Monitored Shop
test('Verified user does have a monitored shop ( tags: @shop-monitoring )', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.verifyEntriesShopWithUrl();
});

// User add new shop that already exist --shopee
test('Success inserting existing shop when user fill valid existing URL link have quota sufficient - shopee ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateLatestUpdatedInProgress(); //lates update in progress, wto 15s, reload
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// User add new shop that already exist --tokopedia
test('Success inserting existing shop when user fill valid existing URL link have quota sufficient - tokopedia ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateLatestUpdatedInProgress(); //lates update in progress, wto 15s, reload
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Shopee (same url like before)
test('When already reach maximum shop monitored limit, user delete existing shops and add same shop url again at Shopee ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop5@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_shopee);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_shopee);
  await shopMonitorListPage.addNewShop(validShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateLatestUpdatedInProgress(); //lates update in progress, wto 15s, reload
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Tokped (same url like before)
test('When already reach maximum shop monitored limit, user delete existing shops and add same shop url again at Tokopedia ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi';

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop5@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_tokped);
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateLatestUpdatedInProgress(); //lates update in progress, wto 15s, reload
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Shopee (different url shop)
test('When already reach maximum shop monitored limit, user delete existing shops and add different shop url again at Shopee ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/talasi';
  const validShopUrl_shopeeNew = 'https://shopee.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop5@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_shopee);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_shopee);
  await shopMonitorListPage.addNewShop(validShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateLatestUpdatedInProgress(); //lates update in progress, wto 15s, reload
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Tokped (different url shop)
test('When already reach maximum shop monitored limit, user delete existing shops and add different shop url again at Tokopedia ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi';
  const validShopUrl_tokpedNew = 'https://tokopedia.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop5@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_tokped);
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateLatestUpdatedInProgress(); //lates update in progress, wto 15s, reload
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonDisabled(); // verify update button disabled
});

// User reach maximum limit and click "mohon tambah" button
test('When already reach maximum shop limit, user click “mohon tambah” button ( tags: @shop-monitoring )', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop5@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.requestQuota();
  await shopMonitorListPage.validateRequestQuotaSuccess();
});

// Updated in < 1 Hour
test('When it was updated under 1 hour ago, user click update button and update button will disabled within delay range limit And when already passed delay range limit, update button will be enable ( tags: @shop-monitoring )', async ({
  page,
}) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateLatestUpdatedDone();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
});
// Updated in 1 - 24 Hour
test('When it was updated 1 until 24 hour ago, user click update button and update button will disabled within delay range limit And when already passed delay range limit, update button will be enable ( tags: @shop-monitoring )', async ({
  page,
}) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop100@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateLatestUpdatedDone();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
});
// Updated in 1 Day
test('When it was updated 1 day ago, user click update button and update button will disabled within delay range limit And when already passed delay range limit, update button will be enable ( tags: @shop-monitoring )', async ({
  page,
}) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop100@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateLatestUpdatedDone();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
});
// Updated in 1 Week
test('When it was updated 1 week ago, user click update button and update button will disabled within delay range limit And when already passed delay range limit, update button will be enable ( tags: @shop-monitoring )', async ({
  page,
}) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop100@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(lastUpdate_1Week);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateLatestUpdatedDone();
  await shopMonitorListPage.validateUpdateButtonDisabled(lastUpdate_1Week);
});
// Updated in 1 Month
test('When it was updated 1 month ago, user click update button and update button will disabled within delay range limit And when already passed delay range limit, update button will be enable ( tags: @shop-monitoring )', async ({
  page,
}) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop100@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateLatestUpdatedDone();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
});
// Updated in 1 Year
test('When it was updated 1 year ago, user click update button and update button will disabled within delay range limit And when already passed delay range limit, update button will be enable ( tags: @shop-monitoring )', async ({
  page,
}) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop100@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateLatestUpdatedDone();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
});

// Tooltip Gagal Update
test('When updated sync finished and shop url is not found, user will see update button is disabled with tooltip failed update message text ( tags: @shop-monitoring )', async ({ page }) => {
  const tooltip_status = 'failed';
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop404@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
  await shopMonitorListPage.validateFirstSyncFailed();
  await shopMonitorListPage.validateTootipUpdateShow(tooltip_status);
});

// Tooltip Success Update
test('When updated sync finished and shop url is not found, user will see update button is disabled with tooltip success update message text ( tags: @shop-monitoring )', async ({ page }) => {
  const tooltip_status = 'success';
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop404@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.waitTimeOutUpdate();
  await shopMonitorListPage.validateUpdateButtonDisabled(link_url);
  await shopMonitorListPage.validateTootipUpdateShow(tooltip_status);
});

// See Tooltip Last Update in Progress when Update
test('When updated sync in progress, user hover to last update and will show tooltip last update message text ( tags: @shop-monitoring )', async ({ page }) => {
  const tooltip_status = 'success';
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop404@sdet.id', 'anggur123!');
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateTootipLastUpdateShow();
});

// Add Url Shop Then Failed to Add - Shopee
test('Failed to add new shop, when user add Shop with valid URL - shopee ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_shopee);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.validateFirstSyncInProgress();
  await shopMonitorListPage.verifyGagalFirstAdd(validShopUrl_shopee);
});

// Add Url Shop Then Failed to Add - Tokopedia
test('Failed to add new shop, when user add Shop with valid URL - tokopedia ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_tokped);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.validateFirstSyncInProgress();
  await shopMonitorListPage.verifyGagalFirstAdd(validShopUrl_tokped);
});

// User update shop then gagal - tokopedia
test('Failed to update shop, when user click update shop - tokopedia ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(validShopUrl_tokped);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.validateFirstSyncInProgress();
  await shopMonitorListPage.verifyGagalUpdateList(validShopUrl_tokped);
});

// User update shop then gagal - shopee
test('Failed to update shop, when user click update shop - shopee ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(validShopUrl_shopee);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.validateFirstSyncInProgress();
  await shopMonitorListPage.verifyGagalUpdateList(validShopUrl_shopee);
});

// User click cancel on remove shop modal
test('User click cancel on remove shop modal ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.cancelRemoveShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListCancelDeleted(validShopUrl_tokped);
});

// User click delete button on remove shop modal but failed to delete shop
test('Failed to delete shop when user click delete button on remove shop modal ( tags: @shop-monitoring )', async ({ page }) => {
  const validShopUrl_tokped = 'https://tokopedia.co.id/talasi';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.clickCustomerAnalysisMenu();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListCancelDeleted(validShopUrl_tokped);
});
