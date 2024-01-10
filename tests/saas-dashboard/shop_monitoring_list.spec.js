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
test('When user access Shop Monitoring page from mobile web then user see blanket and see main dashboard page after click Kembali ke Beranda ( tags: @price-monitoring @nightly-price-monitoring )', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup()
  await shopMonitorListPage.verifyShopMonitoringPageList();
});

// Unverified User
test('No access to Shop Monitoring when user unverified ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await homePage.seeUnverifiedPopupNotification();
  await homePage.backToBerandaFromUnverifiedPopupNotification();
});

// Already Have Access but Changing Email - recheck
test.skip('User have access to Shop Monitoring then user change to the another email and verify again ( tags: @shop-monitoring-list)', async ({ page }) => {
  let default_email_data  = { email: 'test_shop_monitoring_list@sdet.id' };
  let update_email_data = { email: 'test_shop1@sdet.id' };
  test.slow();
  // >> Initial Login with Right Access
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(default_email_data.email, 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  // >> Change to Another Email
  await homePage.clickEditProfileMenu();
  await editProfilPage.clickUbahEmailButton();
  await editProfilChangeEmail.successUpdateEmail(update_email_data);
  await editProfilPage.verifyEmailSuccesUpdated(update_email_data);
  // >> Will See Unverified Popup
  await homePage.goToShopMonitoringMenu();
  await homePage.seeUnverifiedPopupNotification();
  await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
});

// Tidak punya toko yang dipantau || masih memiliki kuota untuk add shop, akan melihat add shop button
test('Verified user does not have a monitored shop and shop quota is sufficient, then user will see add shop button ( tags: @@nighly-shop-monitoring-list @shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const email = process.env[env+'_SHOPMONITORING_3_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_3_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup()
  await shopMonitorListPage.verifyShopMonitoringPageList();
});

// Empty URL and Invalid Shop
test('Getting error message when user fill empty URL or Invalid URL link and save button will be disabled ( tags: @@nighly-shop-monitoring-list @shop-monitoring-list)', async ({ page }) => {
  const emptyShopUrl = '';
  const invalidShopUrl = ' https://shopee.co.id/samsung.official';
  const email = process.env[env+'_SHOPMONITORING_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  // ada popup disclaimer
  await shopMonitorListPage.addNewShop(emptyShopUrl);
  await shopMonitorListPage.verifyEmptyUrlNewShop();
  await shopMonitorListPage.cancelToAddShop();
  await shopMonitorListPage.addNewShop(invalidShopUrl);
  await shopMonitorListPage.verifyInvalidUrlNewShop();
});

// User add new shop that already exist --shopee
test('Success inserting existing shop when user fill valid existing URL link have quota sufficient - shopee ( tags: @shop-monitoring-list)', async ({ page }) => {
  const existingShopUrl_shopee = 'https://shopee.co.id/samsung.official';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(existingShopUrl_shopee);
  await shopMonitorListPage.verifyValidUrlNewShop();
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(existingShopUrl_shopee);
  await shopMonitorListPage.validateUpdateButtonAndTooltip(existingShopUrl_shopee, 'success');
});

// User add new shop that already exist --tokopedia
test('Success inserting existing shop when user fill valid existing URL link have quota sufficient - tokopedia ( tags: @@nighly-shop-monitoring-list @shop-monitoring-list)', async ({ page }) => {
  const existingShopUrl_tokped = 'https://shopee.co.id/polytron.id';
  const email = process.env[env+'_SHOPMONITORING_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(existingShopUrl_tokped); 
  await shopMonitorListPage.verifyValidUrlNewShop(); 
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(existingShopUrl_tokped);
  await shopMonitorListPage.validateUpdateButtonAndTooltip(existingShopUrl_tokped, 'success');
});

// User reach maximum limit and delete existing shop then add new shop -- Shopee (same url like before) - flag
test('When already reach maximum shop monitored limit, user delete existing shops and add same shop url again at Shopee ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/samsung.official';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_shopee);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_shopee);
  await shopMonitorListPage.addNewShop(validShopUrl_shopee);
  await shopMonitorListPage.verifyValidUrlNewShop();
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee);
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_shopee, 'success');
});

// User reach maximum limit and delete existing shop then add new shop -- Tokped (same url like before) - flag
test('When already reach maximum shop monitored limit, user delete existing shops and add same shop url again at Tokopedia ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped = 'https://www.tokopedia.com/cessaindonesia'; //below 12 hour
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_tokped);
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_tokped, 'success'); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Shopee (different url shop) - flag
test('When already reach maximum shop monitored limit, user delete existing shops and add different shop url again at Shopee ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/sandiskofficial';
  const validShopUrl_shopeeNew = 'https://shopee.co.id/roughneck1991';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_shopee);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_shopee);
  await shopMonitorListPage.addNewShop(validShopUrl_shopeeNew); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopeeNew); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_shopeeNew, 'success'); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Tokped (different url shop) - flag
test('When already reach maximum shop monitored limit, user delete existing shops and add different shop url again at Tokopedia ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped1 = 'https://www.tokopedia.com/steelseries';
  const validShopUrl_tokped2 = 'https://www.tokopedia.com/wollmart-light';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped1);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_tokped1);
  await shopMonitorListPage.addNewShop(validShopUrl_tokped2); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped2); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_tokped2, 'success'); // verify update button disabled
});

// User reach maximum limit and click "mohon tambah" button
test('When already reach maximum shop limit, user click “mohon tambah” button ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.requestQuota();
  await shopMonitorListPage.validateRequestQuotaSuccess();
});

// Updated in 1 - 24 Hour (below 12 hours)
test('When data was updated below 12 hour ago, user will see update button is disabled within delay range limit ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/steelseries';
  const email = process.env[env+'_SHOPMONITORING_3_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_3_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateUpdateButtonAndTooltip(link_url, 'success');
});
// Updated in 1 - 24 Hour (above 12 hour)
test('When data was updated above 12 hour ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://shopee.co.id/gramediayogyasudirman';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
});
// Updated in 1 Day (yesterday)
test('When data was updated in 1 day ago, user will see update button is enabled and can be update data to latest time ( tags: @nighly-shop-monitoring-list @shop-monitoring-list )', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/sneakersflash'; 
  const email = process.env[env+'_SHOPMONITORING_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.verifyCanUpdated(link_url);
});
// Updated in 1 Week
test('When data was updated 1 week ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/mauryhijab'; 
  const email = process.env[env+'_SHOPMONITORING_3_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_3_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.verifyCanUpdated(link_url);
});
// Updated in 1 Month
test('When data was updated 1 month ago, user will see update button is enabled and can be update data to latest time ( tags: @nighly-shop-monitoring-list @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/batikkeri'; 
  const email = process.env[env+'_SHOPMONITORING_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.verifyCanUpdated(link_url);
});
// Updated in 1 Year
test('When data was updated 1 year ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/cessaindonesia';
  const email = process.env[env+'_SHOPMONITORING_3_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_3_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.verifyCanUpdated(link_url);
});

// See Tooltip Last Update in Progress when Update -- (Masih defect belum bisa dijalankan)
test('[Defect SANS-134]When updated sync in progress, user hover to last update and will show tooltip last update message text ( tags: @akun1 @shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://shopee.co.id/eiger_adventure'; //isi link url-nya
  const email = process.env[env+'_SHOPMONITORING_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateTootipLastUpdateShow(link_url);
});

// Add Url Shop Then Failed to Add - Shopee (Tidak ada koneksi ke marketplace)
test('Failed to add new shop, when user add Shop with valid URL - shopee ( tags: @shop-monitoring-list @account3)', async ({ page }) => {
  const link_url = 'https://shopee.co.id/sandiskofficial';
  const email = process.env[env+'_SHOPMONITORING_3_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_3_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(link_url);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.verifyErrorUrl();
  
});

// Add Url Shop Then Failed to Add - Tokopedia (Tidak ada koneksi ke marketplace)
test('Failed to add new shop, when user add Shop with valid URL - tokopedia ( tags: @shop-monitoring-list )', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/steelseries';
  const email = process.env[env+'_SHOPMONITORING_2_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_2_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(link_url);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.verifyErrorUrl();
});

// User update shop then gagal - tokopedia
test('Failed to update shop, when user click update shop - tokopedia ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/steelseries1';
  const email = process.env[env+'_SHOPMONITORING_3_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_3_PASSWORD'];
  
  test.slow();
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateFirstSyncInProgress(link_url);
  await shopMonitorListPage.validateUpdateButtonAndTooltip(link_url, 'failed');
  await shopMonitorListPage.validateFirstSyncFailed(link_url);
});

// User update shop then gagal - shopee
test('Failed to update shop, when user click update shop - shopee ( tags: @shop-monitoring-list )', async ({ page }) => {
  const link_url = 'https://shopee.co.id/capstrade1';
  test.slow();
  const email = process.env[env+'_SHOPMONITORING_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateFirstSyncInProgress(link_url);
  await shopMonitorListPage.validateUpdateButtonAndTooltip(link_url, 'failed');
  await shopMonitorListPage.validateFirstSyncFailed(link_url);
});

// User click cancel on remove shop modal
test('User click cancel on remove shop modal ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped = 'https://shopee.co.id/gramediayogyasudirman';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.cancelRemoveShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListCancelDeleted(validShopUrl_tokped);
});
