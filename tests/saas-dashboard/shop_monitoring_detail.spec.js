const { test } = require('@playwright/test');
const { SaaSDashboard } = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const env = process.env.ENV;

let saaSDashboard, registerPage, loginPage, editProfilPage, editProfilChangeEmail, homePage, mailtrapPage, shopMonitorListPage, shopMonitorDetailPage;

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
});

// Goto Shop Monitoring Detail from Shop Monitoring List
test('validate shop monitoring details ( tags: @shop-monitoring-detail @smoke-shop-monitoring-detail @nighly-shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://shopee.co.id/gramediayogyasudirman';
  const nameShop = 'Gramedia Authorized Yogyakarta';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyBreadcrumb();
  await shopMonitorDetailPage.goToListByPantauTokoBreadcrumb();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByLihatDetailAction(url);
  await shopMonitorDetailPage.verifySelectedShopCard(nameShop, url);
});

// Goto Shop Monitoring Detail directly from valid URL
test('User will see shop monitoring detail When open valid URL of shop monitoring detail ( tags: @shop-monitoring-detail @smoke-shop-monitoring-detail @nighly-shop-monitoring-detail )', async ({ page }) => {
  const endpointURL = '65-gramedia-authorized-yogyakarta';
  test.slow();
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorDetailPage.goToURL(endpointURL); //link url toko yang valid
  await shopMonitorDetailPage.verifySelectedShopOverview('Berhasil');
});

// Goto Shop Monitoring Detail directly from not found URL - (Belum ada testId di Pagenya)
test('User will see 404 not found page in shop monitoring detail When open disabled shop monitoring data ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const endpointURL = '28-koze-official-shop';
  test.slow();
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorDetailPage.goToURL(endpointURL); //link url toko yang pasti disabled
  await shopMonitorDetailPage.verifyShopDetailPageNotFound();
});

// User will see Name and URL of the shop (tokopedia)
test('User will see name and url of the tokopedia shop in shop monitoring detail ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const nameShop = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySelectedShopCard(nameShop, url);
});

// User will see Name and URL of the shop (shopee)
test('User will see name and url of the shopee shop in shop monitoring detail ( tags: @shop-monitoring-detail @smoke-shop-monitoring-detail @nighly-shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://shopee.co.id/gramediayogyasudirman';
  const nameShop = 'Gramedia Authorized Yogyakarta';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySelectedShopCard(nameShop, url);
});

// User will direct to shopee shop page and verify url shop is same - (shopee)
test('User will direct to the shopee shop from shop monitoring detail ( tags: @shop-monitoring-detail @smoke-shop-monitoring-detail @nighly-shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://shopee.co.id/gramediayogyasudirman';
  const text = 'gramediayogyasudirman';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.clickUrlShopDetails();
  await shopMonitorDetailPage.verifyMarketplaceUrl(text);
});

// User will direct to tokopedia shop page and verify url shop is same - (tokopedia)
test('User will direct to the tokopedia shop from shop monitoring detail ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const text = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akunb@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.clickUrlShopDetails();
  await shopMonitorDetailPage.verifyMarketplaceUrl(text);
});

// User will view details shop data when fully available
test('User will view all of details shop data when fully available ( tags: @shop-monitoring-detail @smoke-shop-monitoring-detail @nighly-shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://shopee.co.id/gramediayogyasudirman';
  const email = process.env[env+'_SHOPMONITORING_1_EMAIL'];
  const password = process.env[env+'_SHOPMONITORING_1_PASSWORD'];

  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySelectedShopOverview('Berhasil');
});

// User will view dash in all details shop data when not fully available
test('User will view dash in all details shop data when not fully available ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://www.tokopedia.com/cessaindonesia';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySelectedShopOverview('Tokped');
});

test('User will view details shop monitoring data without keyword filter ( tags: @shop-monitoring-detail)', async ({ page }) => {
  const url = 'https://www.tokopedia.com/cessaindonesia';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySetKeywordsFirst();
});

test('User will back to details shop monitoring when click cancel button ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://www.tokopedia.com/cessaindonesia';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySetKeywordsFirst();
  await shopMonitorDetailPage.clickAddKeyword();
  await shopMonitorDetailPage.verifySetKeywordsModal();
  await shopMonitorDetailPage.cancelSetKeyword();
  await shopMonitorDetailPage.verifySetKeywordsFirst();
});

// Start (skip) - belum ada snackbar when set keyword
test('User add new keyword filter value when fill valid keyword ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://www.tokopedia.com/cessaindonesia';
  const keyword = 'baju';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.clickAddKeyword();
  await shopMonitorDetailPage.verifySetKeywordsModal();
  await shopMonitorDetailPage.simpanSetKeyword(keyword);
  await shopMonitorDetailPage.verifySetKeywordsProcessing();
  await shopMonitorDetailPage.verifySnackbarSetKeyword('Berhasil');
  await shopMonitorDetailPage.verifySetKeywordsValue(keyword);
});

test('User cant add new keyword filter value when fill invalid keyword ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const keyword = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.clickAddKeyword();
  await shopMonitorDetailPage.verifySetKeywordsModal();
  await shopMonitorDetailPage.simpanSetKeyword(keyword);
  await shopMonitorDetailPage.verifySetKeywordsProcessing();
  await shopMonitorDetailPage.verifySnackbarSetKeyword('Gagal');
  await shopMonitorDetailPage.verifySetKeywordsFirst();
});

test('User change keyword filter value with valid keyword ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const keyword = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.clickEditKeyword();
  await shopMonitorDetailPage.verifySetKeywordsModal();
  await shopMonitorDetailPage.clearSetKeyword();
  await shopMonitorDetailPage.simpanSetKeyword(keyword);
  await shopMonitorDetailPage.verifySetKeywordsProcessing();
  await shopMonitorDetailPage.verifySnackbarSetKeyword('Berhasil');
  await shopMonitorDetailPage.verifySetKeywordsValue(keyword);
});

test('User change keyword filter value with invalid keyword ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const newKeyword = '';
  const pastKeyword = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.clickEditKeyword();
  await shopMonitorDetailPage.verifySetKeywordsModal();
  await shopMonitorDetailPage.clearSetKeyword();
  await shopMonitorDetailPage.simpanSetKeyword(newKeyword);
  await shopMonitorDetailPage.verifySetKeywordsProcessing();
  await shopMonitorDetailPage.verifySnackbarSetKeyword('Gagal');
  await shopMonitorDetailPage.verifySetKeywordsFirst(pastKeyword);
});

// END (skip) - belum ada snackbar when set keyword

// Belum ada request schedular
test('User click request for daily schedular update on bottom of detail page ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyBannerRequestSchedular();
  await shopMonitorDetailPage.clickRequestSchedular();
  await shopMonitorDetailPage.verifyBannerRequestClicked();
});

test('Validate Menampilkan 10 per halaman, Menampilkan 20 per halaman, Menampilkan 50 per halaman and Menampilkan 100 per halaman ( tags: @shop-monitoring-detail )', async ({ page }) => {
  /* Test Cases Link :
        - testcase/melaka/shop-monitoring-detail/Validate Showing 10 per halaman, 20 per halaman, 50 per halaman, and 100 per halaman
        - testcase/melaka/shop-monitoring-detail/Validate page number 1 and total produk between 1 - 10 if user click page 1 then refresh the page
        - testcase/melaka/shop-monitoring-detail/Validate page number 1 and total produk between 1 - 20 if user click page 2 then refresh the page
        - testcase/melaka/shop-monitoring-detail/Validate paging of left arrow is disabled and right arrow is enabled if user on first page
        - testcase/melaka/shop-monitoring-detail/Validate paging of left arrow is enabled and right arrow is disabled if user on last page
        - testcase/melaka/shop-monitoring-detail/Validate page number 3 is opened if user click pagination 3
    */
  const url = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.validateDisplayProductPerPage('50', '1 - 50');
  await shopMonitorDetailPage.selectCertainPage('1');
  await shopMonitorDetailPage.validateDisplayProductPerPage('50', '1 - 50');
  await shopMonitorDetailPage.validateLeftArrowPageIsDisabled();
  await shopMonitorDetailPage.validateRightArrowPageIsEnabled();
  await shopMonitorDetailPage.changeDisplayProductPerPage('10');
  await shopMonitorDetailPage.validateDisplayProductPerPage('10', '1 - 10');
  await shopMonitorDetailPage.selectCertainPage('2');
  await shopMonitorDetailPage.validateDisplayProductPerPage('10', '11 - 20');
  await shopMonitorDetailPage.validateLeftArrowPageIsEnabled();
  await shopMonitorDetailPage.validateRightArrowPageIsEnabled();
  await shopMonitorDetailPage.refreshPage();
  await shopMonitorDetailPage.validateDisplayProductPerPage('10', '11 - 20');
  await shopMonitorDetailPage.changeDisplayProductPerPage('20');
  await shopMonitorDetailPage.validateDisplayProductPerPage('20', '1 - 20');
  await shopMonitorDetailPage.selectCertainPage('3');
  await shopMonitorDetailPage.validateDisplayProductPerPage('20', '41 - 60');
  await shopMonitorDetailPage.validateLeftArrowPageIsEnabled();
  await shopMonitorDetailPage.validateRightArrowPageIsEnabled();
  await shopMonitorDetailPage.refreshPage();
  await shopMonitorDetailPage.validateDisplayProductPerPage('20', '41 - 60');
  await shopMonitorDetailPage.changeDisplayProductPerPage('50');
  await shopMonitorDetailPage.validateDisplayProductPerPage('50', '1 - 50');
  await shopMonitorDetailPage.selectCertainPage('4');
  await shopMonitorDetailPage.validateDisplayProductPerPage('50', '151 - 200');
  await shopMonitorDetailPage.changeDisplayProductPerPage('100');
  await shopMonitorDetailPage.validateDisplayProductPerPage('100', '1 - 100');
  await shopMonitorDetailPage.validateLeftArrowPageIsDisabled();
  await shopMonitorDetailPage.validateRightArrowPageIsDisabled();
});

// Masih defect by manual
test('Update sync button will be disabled when latest updated is "Baru saja" ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySyncLatestUpdate('Baru saja');
  await shopMonitorDetailPage.verifySyncTooltipSuccess();
});

// testId belum ada (masih dummy)
test('Update sync button will be disabled when latest updated below in 12 hour limit time range ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = 'https://shopee.co.id/roughneck1991';
  const hour = 4;
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySyncLatestUpdate(hour);
  await shopMonitorDetailPage.verifySyncTooltipSuccess();
});

// testId belum ada (masih dummy)
test('Update sync button will be enabled when latest updated above in 12 hour limit time range ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySyncLatestUpdate('13');
  await shopMonitorDetailPage.verifySyncEnabled();
});

test('User will show tooltip in sync update and when click sync update ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithCertainAccountToSaaSDashboard('akuna@mail.com', 'Testingdev123!');
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyDisclaimerPopup();
  await shopMonitorListPage.clickDisclaimerPopup();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifySyncEnabled();
  await shopMonitorDetailPage.clickSyncButton();
  await shopMonitorDetailPage.verifySyncTooltipDisabled();
});

test('User change type of category based on revenue from high to low ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const typeCategory = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyTextCategory('Kategori');
  await shopMonitorDetailPage.changeCategorytype();
  await shopMonitorDetailPage.verifyTextCategory(typeCategory);
});

test('User will see detail transaction table when data is available ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const typeCategory = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyTextCategory('Kategori');
  await shopMonitorDetailPage.verifyWithoutCategory();
  await shopMonitorDetailPage.changeCategorytype();
  await shopMonitorDetailPage.verifyTextCategory(typeCategory);
  await shopMonitorDetailPage.verifyDetailTransaction('Loading');
  await shopMonitorDetailPage.verifyDetailTransaction('Berhasil');
});

test('User will direct to detail product page when click table row of product list on shop monitoring details ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const typeCategory = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyTextCategory('Kategori');
  await shopMonitorDetailPage.verifyWithoutCategory();
  await shopMonitorDetailPage.changeCategorytype();
  await shopMonitorDetailPage.verifyTextCategory(typeCategory);
  await shopMonitorDetailPage.verifyProductList('Loading');
  await shopMonitorDetailPage.verifyProductList('Berhasil');
  await shopMonitorDetailPage.verifyValueProductList();
  await shopMonitorDetailPage.clickProductListRow();
});

test('User will direct to detail product page when click icon detail on product list on shop monitoring details ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const typeCategory = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyTextCategory('Kategori');
  await shopMonitorDetailPage.verifyWithoutCategory();
  await shopMonitorDetailPage.changeCategorytype();
  await shopMonitorDetailPage.verifyTextCategory(typeCategory);
  await shopMonitorDetailPage.verifyProductList('Loading');
  await shopMonitorDetailPage.verifyProductList('Berhasil');
  await shopMonitorDetailPage.verifyValueProductList();
  await shopMonitorDetailPage.clickProductListIcon();
});

test('User change to another shop when click "pantau toko lain" ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const name = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.changeToAnotherShop();
  await shopMonitorDetailPage.verifyChangeShopModal();
  await shopMonitorDetailPage.clickAnotherShop();
  await shopMonitorDetailPage.clickPilihOrKembali('Kembali');
  await shopMonitorDetailPage.changeToAnotherShop();
  await shopMonitorDetailPage.clickAnotherShop();
  await shopMonitorDetailPage.clickPilihOrKembali('Pilih');
  await shopMonitorDetailPage.verifyDisabledChangeShopButton();
  await shopMonitorDetailPage.verifyAfterChangeShop(name);
});

test('User will see disabled "pantau toko lain" button when only have one shop ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const typeCategory = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyDisabledChangeShopButton();
});

test('User will see donut and graph charts on shop monitoring details ( tags: @shop-monitoring-detail )', async ({ page }) => {
  const url = '';
  const typeCategory = '';
  await loginPage.goToLoginPage();
  await loginPage.loginWithVerifiedAccountToSaaSDashboard();
  await homePage.goToShopMonitoringMenu();
  await shopMonitorListPage.verifyShopMonitoringPageList();
  await shopMonitorListPage.goToDetailsByRow(url);
  await shopMonitorDetailPage.verifyDonutChart();
  await shopMonitorDetailPage.verifyGraphChart();
});
