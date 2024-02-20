const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {SubAccountAPI} = require('../../utils/api/api-sub-account/sub_account');

let saasDashboard, loginPage, homePage, noAccessInfoPage, editProfilePage, editAkunTambahan, journalPage, orderPage, productPage, stockListPage, koneksiTokoOnline, env, apiContext, login

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    noAccessInfoPage = saasDashboard.getNoAccessInfoPage();
    journalPage = saasDashboard.getAccountingJournalPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    editAkunTambahan = saasDashboard.getEditAkunTambahanPage();
    orderPage = saasDashboard.getMyOrderPage();
    productPage = saasDashboard.getInventoryProductPage();
    stockListPage = saasDashboard.getInventoryStockPage();
    koneksiTokoOnline = saasDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Sub Account - User login as Manager Role, validate the accesses ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/
    */
    const sub_account = {email:'sub.account3a@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateManagerRoleAccessMenu();

});

test('Sub Account - User login as Sales Role, validate the accesses ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/SAAS-11327/Sub account have Saldo Saya page access, validate sub account can see Saldo Saya menu in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11335/Sub account have Laporan Toko page access, validate sub account can see Laporan Toko menu in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11337/Sub account have Analisis Pelanggan page access, validate sub account can see Analisis Pelanggan menu in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11338/Sub account have Pantau Harga page access, validate sub account can see Pantau Harga menu in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11339/Sub account have Promosi Katalog Melaka page access, validate sub account can see Promosi Katalog Melaka menu in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11327/Sub account don't have access to Saldo Saya page, validate Saldo Saya menu is not show in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11327/Sub account don't have access to Kasir page, validate sub account cannot access Kasir page through URL
        - testcase/melaka/multiple-accounts/SAAS-11329/Sub account don't have access to Order page, validate Order menu is not show in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11329/Sub account don't have access to Order page, validate sub account cannot access Order page through URLs.txt
        - testcase/melaka/multiple-accounts/SAAS-11330/Sub account don't have access to Produk page, validate Produk menu is not show in sidebar.txt
        - testcase/melaka/multiple-accounts/SAAS-11330/Sub account don't have access to Produk page, validate sub account cannot access Produk page through URLs.txt
    */
    const sub_account = {email:'sub.account3b@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateSalesRoleAccessMenu();
    // Go to PoS
    await homePage.clickCashierMenuAndCloseTokoSayaMenu();
    // Go to Laporan Toko
    await homePage.goToListReportMenu();
    // Go to Analisis Pelanggan
    await homePage.clickCustomerAnalysisMenu();
    // Go to Pantau Harga
    await homePage.goToPriceMonitoringMenu();
    // Go to Katalog
    await homePage.goToMelakaCatalogMenu();
    // Hit URL for not have access
    await homePage.goToSaldoSayaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToOrderURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToProductURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToStockURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToCatatanKeuanganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    // await homePage.goToBroadcastViaWhatsappURL();
    // await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKoneksiTokoOnlineURL();
    await noAccessInfoPage.validateNoAccessInfoPage();

});

test('Sub Account - User login as Warehouse Role, validate the accesses ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/
    */
    const sub_account = {email:'sub.account3c@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateWarehouseRoleAccessMenu();
    // Go to Order menu
    await homePage.goToMyOrderMenu();
    // Go to Produk menu
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Go to Stok Inventori menu
    await homePage.goToStockSubmenu();
    // Go to Laporan Toko menu
    await homePage.goToListReportMenu();
    // Hit URL for not have access
    await homePage.goToSaldoSayaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKasirURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToCatatanKeuanganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToAnalisisPelangganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToPantauHargaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKatalogURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    // await homePage.goToBroadcastViaWhatsappURL();
    // await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKoneksiTokoOnlineURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Sub Account - User login as Marketing Role, validate the accesses ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/
    */
    const sub_account = {email:'sub.account3d@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateMarketingRoleAccessMenu();
    // Go to Laporan Toko menu
    await homePage.goToListReportMenu();
    // Go to Analisis Pelanggan
    await homePage.clickCustomerAnalysisMenu();
    // Go to Pantau Harga
    await homePage.goToPriceMonitoringMenu();
    // Go to Katalog
    await homePage.goToMelakaCatalogMenu();
    // Go to Broadcast via Whatsapp
    // await homePage.goToMyPromotionMenu();
    // await homePage.goToPromotionWhatsappMenu();
    // Hit URL for not have access
    await homePage.goToBerandaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToSaldoSayaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKasirURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToOrderURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToProductURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToStockURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToCatatanKeuanganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKoneksiTokoOnlineURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Sub Account - User login as Finance Role, validate the accesses ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/
    */
    const sub_account = {email:'sub.account3e@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateFinanceRoleAccessMenu();
    // Go to Saldo Saya menu
    await homePage.goToMyBalanceMenu();
    // Go to Produk menu
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Go to Stok Inventori menu
    await homePage.goToStockSubmenu();
    // Go to Laporan Toko menu
    await homePage.goToListReportMenu();
    // Go to Catatan Keuangan menu
    await homePage.goToAccountingJournalMenu();
    // Hit URL for not have access
    await homePage.goToKasirURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToOrderURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToAnalisisPelangganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToPantauHargaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKatalogURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    // await homePage.goToBroadcastViaWhatsappURL();
    // await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKoneksiTokoOnlineURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Sub Account - User login as Cashier Role, validate the accesses ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/
    */
    const sub_account = {email:'sub.account4a@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateCashierRoleAccessMenu();
    // Go to PoS
    await homePage.clickCashierMenuAndCloseTokoSayaMenu();
    // Go to Order menu
    await homePage.goToMyOrderMenu();
    // Hit URL for not have access
    await homePage.goToBerandaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToSaldoSayaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToProductURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToStockURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToCatatanKeuanganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToLaporanTokoURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToAnalisisPelangganURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToPantauHargaURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKatalogURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    // await homePage.goToBroadcastViaWhatsappURL();
    // await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKoneksiTokoOnlineURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
});

test('Parent account revoke accesses (Main Features), validate sub account accesses is updated ( tags: @test-run @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {
    /* Test Cases Link :
        - testcase/melaka/multiple-accounts/
    */
    
    test.slow()
    const sub_account = {email: 'sub.account4b@sdet.com', password: 'Testingdev123!', index: 1, name: 'Sub Account 4B', user_id: 'ba4ae78e-9f8e-4511-a513-749601ba1c45'};
    const parent_account = {email: 'parent.account4@sdet.com', password: 'Testingdev123!'};

    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    const subAccountAPI = new SubAccountAPI(apiContext);
    const cookies = await login.loginViaAPI(parent_account.email, parent_account.password);

    // Hit API to make sure access data
    const response1 = await subAccountAPI.editSubAccountAccessToAllAccess(cookies, sub_account.user_id);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(parent_account.email, parent_account.password);
    // Click akun tambahan tab
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Edit access
    await editProfilePage.clickUbahPengaturan(sub_account.index);
    await editAkunTambahan.validateUbahAkunTambahanForm(sub_account.name, sub_account.email);
    await editAkunTambahan.clickProductAccess();
    await editAkunTambahan.clickOrderAccess();
    await editAkunTambahan.clickStockAccess();
    await editAkunTambahan.unCheckedKoneksiTokoOnlineAccess();
    await editAkunTambahan.clickSimpanButton();
    await editAkunTambahan.validateModalConfirmationEditAccount(sub_account.name, sub_account.email);
    await editAkunTambahan.clickModalSimpanButton();
    // Logout and login to sub account
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    // Validate access
    await homePage.goToOrderURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToProductURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToStockURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToKoneksiTokoOnlineURL();
    await noAccessInfoPage.validateNoAccessInfoPage();

    // Hit API to change access data
    const response2 = await subAccountAPI.editSubAccountAccessToAllAccess(cookies, sub_account.user_id);

});

test('Sub account with view only accesses, validate all button in not empty state pages will be disabled ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {

    const sub_account = {email: 'sub.viewonly@sdet.com', password: 'Testingdev123!'};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    // Go to Order menu
    await homePage.goToMyOrderMenu();
    // Validate button are disabled
    await orderPage.validateButtonsInOrderMenuAreDisabled();
    // Go to Produk menu
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Validate button are disabled
    await productPage.validateAllButtonsAreDisabled();
    // Go to Stok Inventori menu
    await homePage.goToStockSubmenu();
    await stockListPage.validateAllButtonAreDisabled();
    // Go to Koneksi Toko Online
    await homePage.clickKoneksiTokoOnlineMenu();
    await koneksiTokoOnline.validateAllButtonAreDisabled();
});

test('Sub account with view only accesses, validate all button in empty state pages will be disabled ( tags: @access-management @sub-account-flow-and-access-management @nightly-sub-account-flow-and-access-management @smoke-test-sub-account-flow-and-access-management )', async({page}) => {

    const sub_account = {email: 'sub.viewonlyempty@sdet.com', password: 'Testingdev123!'};
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    // Go to Order menu
    await homePage.goToMyOrderMenu();
    // Validate button are disabled
    await orderPage.validateViewOnlyEmptyState();
    // Go to Produk menu
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // Validate button are disabled
    await productPage.validateEmptyStateAllButtonsAreDisabled();
    // Go to Stok Inventori menu
    await homePage.goToStockSubmenu();
    await stockListPage.validateEmptyStateAllButtonsAreDisabled();
    // Go to Koneksi Toko Online
    await homePage.clickKoneksiTokoOnlineMenu();
    // Components are not read as disabled
    await koneksiTokoOnline.validateEmptyStateAllButtonsAreDisabled();
});

test('Sub Account - User login with only piutang access, validate the accesses ( tags: @catalog-support-r2-passed @melaka-catalog-brand-single-nigtly @melaka-catalog-brand-smoke-test-single )', async({page}) => {
    
    const sub_account = {email:'sdet_piutang@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validatePiutangAccessMenu();
    // validate tidak ada akses ke tim sales page
    await homePage.goToTimSalesURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    
})

test('Sub Account - User login with only tim sales access, validate the accesses ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-single @melaka-catalog-brand-single-nigtly )', async({page}) => {
    
    const sub_account = {email:'sdet_sales@sdet.com', password:'Testingdev123!'};
    // Go to login page
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    await homePage.validateTimSalesAccessMenu();
    // validate tidak ada akses ke piutang page
    await homePage.goToPiutangURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
})

test('Parent account revoke accesses (Piutang and Tim Sales), validate sub account accesses is updated ( tags: @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly )', async({page}) => {
    
    test.slow()
    const sub_account = {email: 'sdet_all@sdet.com', password: 'Testingdev123!', index: 1, name: 'SDET All Access', user_id: '6f9f8e2e-d042-4023-a5e3-3fea93ceba0f'};
    const parent_account = {email: 'shop_monitor_dummy2@sdet.com', password: 'Testingdev123!'};

    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    const subAccountAPI = new SubAccountAPI(apiContext);
    const cookies = await login.loginViaAPI(parent_account.email, parent_account.password);

    // Hit API to make sure access data
    const response1 = await subAccountAPI.editSubAccountAccessToAllAccessLatest(cookies, sub_account.user_id);

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(parent_account.email, parent_account.password);
    // Click akun tambahan tab
    await homePage.clickEditProfileMenu();
    await editProfilePage.goToAkunTambahanTab();
    await editProfilePage.validateDisclaimerPopUp();
    await editProfilePage.validateAkunTambahanNoEmptyState();
    // Edit access
    await editProfilePage.clickUbahPengaturan(sub_account.index);
    await editAkunTambahan.validateUbahAkunTambahanForm(sub_account.name, sub_account.email);
    await editAkunTambahan.clickTimSalesAccess();
    await editAkunTambahan.clickPiutangAccess();
    await editAkunTambahan.clickSimpanButton();
    await editAkunTambahan.validateModalConfirmationEditAccount(sub_account.name, sub_account.email);
    await editAkunTambahan.clickModalSimpanButton();
    // Logout and login to sub account
    await homePage.clickKeluarMenu();
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(sub_account.email, sub_account.password);
    // Validate access
    await homePage.goToPiutangURL();
    await noAccessInfoPage.validateNoAccessInfoPage();
    await homePage.goToTimSalesURL();
    await noAccessInfoPage.validateNoAccessInfoPage();

    // Hit API to change access data
    const response2 = await subAccountAPI.editSubAccountAccessToAllAccessLatest(cookies, sub_account.user_id);

});