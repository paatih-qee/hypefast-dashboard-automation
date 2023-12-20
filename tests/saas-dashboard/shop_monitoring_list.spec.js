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
test.skip('When user access Shop Monitoring page from mobile web then user see blanket and see main dashboard page after click Kembali ke Beranda ( tags: @shop-monitoring-list)', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await inventoryStockPage.validateShowPopupBlanket();
  await inventoryStockPage.clickPopupBlanketButton();
});

// Unverified User
test('No access to Shop Monitoring when user unverified ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithUnverifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await homePage.seeUnverifiedPopupNotification();
  await homePage.backToBerandaFromUnverifiedPopupNotification();
});

// Already Have Access but Changing Email
test('User have access to Shop Monitoring then user change to the another email and verify again ( tags: @shop-monitoring-list)', async ({ page }) => {
  let update_email_data = { email: randomizer.RandomEmail() };
  let default_email_data = { email: 'test_shop1@sdet.id' };
  test.slow();
  // >> Initial Login with Right Access
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('test_shop1@sdet.id', 'anggur123!');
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
  await mailtrapPage.verifyEmail(await update_email_data.email);
  await loginPage.goToLoginPage();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  //  >> Change Email to Default Email
  await homePage.clickEditProfileMenu();
  await editProfilPage.clickUbahEmailButton();
  await editProfilChangeEmail.successUpdateEmail(default_email_data);
  await editProfilPage.verifyEmailSuccesUpdated(default_email_data);
  await mailtrapPage.verifyEmailWithoutLogin(default_email_data.email);
  await loginPage.goToLoginPage();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
});

// Tidak punya toko yang dipantau || masih memiliki kuota untuk add shop, akan melihat add shop button
test('Verified user does not have a monitored shop and shop quota is sufficient, then user will see add shop button ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
});

// Empty URL Shop
test('Getting error message when user fill empty URL link and save button will be disabled ( tags: @shop-monitoring-list)', async ({ page }) => {
  const emptyShopUrl = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(emptyShopUrl);
  await shopMonitorListPage.verifyEmptyUrlNewShop();
});

// Invalid URL Shop
test('Getting error message when user fill invalid URL link and save button will be disabled ( tags: @shop-monitoring-list)', async ({ page }) => {
  const invalidShopUrl = 'http://shopee.co.id/samsung';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(invalidShopUrl);
  await shopMonitorListPage.verifyInvalidUrlNewShop();
});

// Not Found URL Shop && Belum ada koneksi marketplace -- (Masih defect belum bisa dijalankan)
test('Getting error message when user fill not found URL link shop and save button will be disabled ( tags: @shop-monitoring-list )', async ({ page }) => {
  const notFoundShopUrl = 'https://tokopedia.com/takadatoko';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(notFoundShopUrl);
  await shopMonitorListPage.verifyCantFoundUrlNewShop();
});

// Valid Url Shop - Shopee
test('Automap marketplace when user fill valid URL link and save button will be enabled - shopee ( tags: @shop-monitoring-list)', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/samsung.official';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify and click save
  await shopMonitorListPage.validateFirstSyncSuccess(validShopUrl_shopee); //success sync
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee); //url verify
});
// Valid Url Shop - Tokopedia
test('Automap marketplace when user fill valid URL link and save button will be enabled - tokopedia ( tags: @shop-monitoring-list)', async ({ page }) => {
  const validShopUrl_tokped = 'https://www.tokopedia.com/tokokokkosong';
  await loginPage.goToLoginPage();
  test.slow();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  await shopMonitorListPage.validateFirstSyncSuccess(); // verify by sync status
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_tokped, 'success'); // verify update button disabled
});

// User add new shop that already exist --shopee
test('Success inserting existing shop when user fill valid existing URL link have quota sufficient - shopee ( tags: @shop-monitoring-list)', async ({ page }) => {
  const existingShopUrl_shopee = 'https://shopee.co.id/samsung.official';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(existingShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(existingShopUrl_shopee); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(existingShopUrl_shopee, 'success'); // verify update button disabled
});

// User add new shop that already exist --tokopedia
test('Success inserting existing shop when user fill valid existing URL link have quota sufficient - tokopedia ( tags: @shop-monitoring-list)', async ({ page }) => {
  const existingShopUrl_tokped = 'https://www.tokopedia.com/wollmart-light';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(existingShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.validateLatestUpdatedDone(); // lates update is done
  await shopMonitorListPage.verifyEntriesShopWithUrl(existingShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(existingShopUrl_tokped, 'success'); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Shopee (same url like before)
test('When already reach maximum shop monitored limit, user delete existing shops and add same shop url again at Shopee ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/cessa.official'; //below 12 hours
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_shopee);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_shopee);
  await shopMonitorListPage.addNewShop(validShopUrl_shopee); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopee); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_shopee, 'success'); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Tokped (same url like before)
test('When already reach maximum shop monitored limit, user delete existing shops and add same shop url again at Tokopedia ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped = 'https://www.tokopedia.com/dbingsoris'; //below 12 hour

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_tokped);
  await shopMonitorListPage.addNewShop(validShopUrl_tokped); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_tokped); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_tokped, 'success'); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Shopee (different url shop)
test('When already reach maximum shop monitored limit, user delete existing shops and add different shop url again at Shopee ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_shopee = 'https://shopee.co.id/cessa.official';
  const validShopUrl_shopeeNew = 'https://shopee.co.id/roughneck1991';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_shopee);
  await shopMonitorListPage.verifyShopListDeleted(validShopUrl_shopee);
  await shopMonitorListPage.addNewShop(validShopUrl_shopeeNew); //tambah toko
  await shopMonitorListPage.verifyValidUrlNewShop(); //verify save button then click save
  test.slow();
  await shopMonitorListPage.verifyEntriesShopWithUrl(validShopUrl_shopeeNew); // verify url and entries shop
  await shopMonitorListPage.validateUpdateButtonAndTooltip(validShopUrl_shopeeNew, 'success'); // verify update button disabled
});

// User reach maximum limit and delete existing shop then add new shop -- Tokped (different url shop)
test('When already reach maximum shop monitored limit, user delete existing shops and add different shop url again at Tokopedia ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped1 = 'https://www.tokopedia.com/cessaindonesia';
  const validShopUrl_tokped2 = 'https://www.tokopedia.com/roughneck-1991';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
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
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.requestQuota();
  await shopMonitorListPage.validateRequestQuotaSuccess();
});

// Updated in < 1 Hour
test('When data was updated below 1 hour ago, user will see update button is disabled within delay range limit( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/cessaindonesia'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateUpdateButtonAndTooltip(link_url, 'success');
});
// Updated in 1 - 24 Hour (below 12 hours)
test('When data was updated below 12 hour ago, user will see update button is disabled within delay range limit ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/cessaindonesia'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateUpdateButtonAndTooltip(link_url, 'success');
});
// Updated in 1 - 24 Hour (above 12 hour)
test('When data was updated above 12 hour ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/dbingsoris'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
});
// Updated in 1 Day (yesterday)
test('When data was updated in 1 day ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list )', async ({ page }) => {
  const link_url = 'https://shopee.co.id/roughneck1991'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
});
// Updated in 1 Week
test('When data was updated 1 week ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://www.tokopedia.com/cessaindonesia'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
});
// Updated in 1 Month
test('When data was updated 1 month ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://shopee.co.id/capstrade'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
});
// Updated in 1 Year
test('When data was updated 1 year ago, user will see update button is enabled and can be update data to latest time ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
});

// Tooltip Gagal Update
test('When updated sync finished and shop url is not found, user will see update button is disabled with tooltip failed update message text ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({
  page,
}) => {
  const link_url = 'https://shopee.co.id/capstrade'; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.validateUpdateButtonAndTooltip(link_url, 'failed');
  await shopMonitorListPage.validateFirstSyncFailed(link_url);
});

// See Tooltip Last Update in Progress when Update -- (Masih defect belum bisa dijalankan)
test('When updated sync in progress, user hover to last update and will show tooltip last update message text ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = ''; //isi link url-nya
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyURLShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateTootipLastUpdateShow(link_url);
});

// Add Url Shop Then Failed to Add - Shopee (Tidak ada koneksi ke marketplace) - (masih defect))
test('Failed to add new shop, when user add Shop with valid URL - shopee ( tags: @shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://shopee.co.id/ariesjk';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(link_url);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.verifyCantFoundUrlNewShop();
});

// Add Url Shop Then Failed to Add - Tokopedia (Tidak ada koneksi ke marketplace) - (masih defect)
test('Failed to add new shop, when user add Shop with valid URL - tokopedia ( tags: @shop-monitoring-list )', async ({ page }) => {
  const link_url = 'https://tokopedia.co.id/talasi1';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.addNewShop(link_url);
  await shopMonitorListPage.verifyValidUrlNewShop();
  await shopMonitorListPage.verifyCantFoundUrlNewShop();
});

// User update shop then gagal - tokopedia
test('Failed to update shop, when user click update shop - tokopedia ( tags: @shop-monitoring-list @smoke-shop-monitoring-list @nighly-shop-monitoring-list)', async ({ page }) => {
  const link_url = 'https://tokopedia.co.id/talasi1';
  test.slow();
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateFirstSyncInProgress(link_url);
  await shopMonitorListPage.validateFirstSyncFailed(link_url);
});

// User update shop then gagal - shopee
test('Failed to update shop, when user click update shop - shopee ( tags: @shop-monitoring-list )', async ({ page }) => {
  const link_url = 'https://shopee.co.id/ariesjk';
  test.slow();
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.clickUpdateByLastUpdated(link_url);
  await shopMonitorListPage.validateFirstSyncInProgress(link_url);
  await shopMonitorListPage.validateFirstSyncFailed(link_url);
});

// User click cancel on remove shop modal
test('User click cancel on remove shop modal ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped = 'https://www.tokopedia.com/tokokokkosong';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.cancelRemoveShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListCancelDeleted(validShopUrl_tokped);
});

// User click delete button on remove shop modal but failed to delete shop
test('Failed to delete shop when user click delete button on remove shop modal ( tags: @shop-monitoring-list )', async ({ page }) => {
  const validShopUrl_tokped = 'https://www.tokopedia.com/tokokokkosong';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.validateMaxLimit();
  await shopMonitorListPage.removeShopUrlList(validShopUrl_tokped);
  await shopMonitorListPage.verifyShopListCancelDeleted(validShopUrl_tokped);
});
