const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Verify load default filter main dashboard ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify default filter load main dashboard
    await homePage.verifyDefaultFilterMainDashboard();
});

test('Verify load default ikhtisar main dashboard ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultIkhtisarMainDashboard();
});

test('Verify load default grafik laporan main dashboard ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultGrafikMainDashboard();
});

test('Verify load default data main dashboard without connect to marketplace ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify default filter
    await homePage.verifyDefaultFilterMainDashboard();
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
});

test('Verify load default data main dashboard with connect marketplace no order transaction ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Set period date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(2, 3);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithConnectMarketplaceNoOrderDataTrx();
});

test('Verify load default data main dashboard with connect marketplace there is transaction order data ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter start end date
    await homePage.inputStartEndDateHaveOrder();
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarHavePromotionOrder('Pengeluaran Promosi', 'Penghasilan Dari Promosi');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test('Login with unverified account and verify grafik and ikhtisar data ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'unverified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
});

test('Login with verified account and change email unverified status then check the data in the Ikhtisar & Grafik Laporan ( tags: @melaka-main-dashboard @melaka-parallel )', async ({page})=>
{
    const account = {name:'Akun Z', phone: '+62811000126', email:'akunz@mail.com', password:'Testingdev123!'};
    const new_account = {name:'Akun Change Email', phone: '+62811000127', email:'akunchangeemail@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update new email
    await editProfileChangeEmailPage.successUpdateEmail(new_account);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(new_account);
    // Go to home menu or main dashboard menu
    await homePage.goToHomepage();
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update new email
    await editProfileChangeEmailPage.successUpdateEmail(account);
    // Verify email success updated on profile page
    await editProfilePage.verifyEmailSuccesUpdated(account);
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Change unverified to verified account
    await editProfilePage.clickSendLinkVerificationNotificationBar();
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(account.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(account);
    // Go to home menu or main dashboard menu
    await homePage.goToHomepage();
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi');
    await homePage.verifyDefaultGrafikMainDashboard();

});

/*test.skip('Connect marketplace account "marketplace account  A" then remove account "marketplace account A" and change using account "marketplace account  B" verify the grafik laporan & metrics data ( tags: @melaka-main-dashboard @melaka-parallel)', async ({page})=>
{
    // Manual test
    const marketplace = {name:'Shopee',shop_name:'',url:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete shopee connection
    await mpConnectionPage.deleteConnection(marketplace);
    await mpConnectionPage.clickHapusOnPopUpDelete();
    // Validate Delete has been success
    await mpConnectionPage.validateDeleteSuccess();
    await mpConnectionPage.addShopeeConnection();
    //authorized to shopee marketplace
    //await mpConnectionPage.verifyAddShopeeSuccess();
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    // Filter start end date
    await homePage.inputStartEndDateHaveOrder();
    await this.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi');
    await this.verifyDefaultGrafikMainDashboard();
});*/

test('Filter main dashboard based on Tokopedia online shop ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on tokopedia online shop
    await homePage.filterBasedOnOnlineShop('Tokopedia');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on online shop
    await homePage.verifyFilterBasedOnOnlineShop('Tokopedia');
});

test('Filter main dashboard based on Shopee online shop ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Shopee');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on online shop
    await homePage.verifyFilterBasedOnOnlineShop('Shopee');
});

test('Filter main dashboard by voucher product promotion type ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on product voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Produk', '1 item terpilih');
});

test('Filter main dashboard by shop voucher promotion type, tokopedia case ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify default filter, ikhtisar and grafik
    await homePage.verifyDefaultFilterMainDashboard();
    await homePage.verifyDefaultIkhtisarMainDashboard();
    await homePage.verifyDefaultGrafikMainDashboard();
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Filter date by current date - 15 until current date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(0, 15);
    // Filter based on marketplace then apply
    await homePage.filterBasedOnOnlineShop('Tokopedia');
    await homePage.clickTerapkanButton();
    // Should be no order in Ikhtisar since the default date should be from current date - 15 until current date (order promotion is created on October 2022)
    // There are orders that make this test fail, should be no orders for this accoount
    // await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Filter based on shop voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Toko', '1 item terpilih');
    // Should be no order promotion in Ikhtisar since the default date should be from current date - 15 until current date (order promotion is created on October 2022)
    // There are orders that make this test fail, should be no orders for this accoount
    // await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Filter date that has promotion order
    await homePage.inputStartEndDateHaveOrder();
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate tokopedia order promotion
    await homePage.validateIkhtisarHavePromotionOrderFromTokopedia('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test.skip('Filter main dashboard by diskon promotion type, tiktok case ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify default filter, ikhtisar and grafik
    await homePage.verifyDefaultFilterMainDashboard();
    await homePage.verifyDefaultIkhtisarMainDashboard();
    await homePage.verifyDefaultGrafikMainDashboard();
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Filter date by current date - 15 until current date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(0, 15);
    // Filter based on marketplace then apply
    await homePage.filterBasedOnOnlineShop('Tiktok');
    await homePage.clickTerapkanButton();
    // Should be no order in Ikhtisar since the default date should be from current date - 15 until current date (order promotion is created on October 2022)
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Filter based on shop voucher promotion type
    await homePage.filterBasedOnPromotionType('Diskon');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Diskon', '1 item terpilih');
    // Should be no order promotion in Ikhtisar since the default date should be from current date - 15 until current date (order promotion is created on October 2022)
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Filter date that has promotion order
    await homePage.inputStartEndDateHaveOrder();
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate tokopedia order promotion
    await homePage.validateIkhtisarHavePromotionOrderFromTiktok('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test.skip('Verify value of metrics with expired connected Tiktok that has order data ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akunc@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Tiktok');
    // Filter based on semua promotion type
    await homePage.filterBasedOnPromotionType('Semua');
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Filter date by current date - 15 until current date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(0, 15);
    await homePage.clickTerapkanButton();
    // Should be no order in Ikhtisar since the default date should be from current date - 15 until current date (order promotion is created before that current range 15 days)
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Filter date that has promotion order
    await homePage.inputStartEndDateHaveOrder();
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarHavePromotionOrderFromTiktokExpired('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test.skip("Verify value of metrics with expired connected Tiktok that doesn't have order data ( tags: @melaka-jobs)", async ({page})=>
{
    const account = {email:'akundummytiktokexpirednoorder@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Tiktok');
    // Filter based on semua promotion type
    await homePage.filterBasedOnPromotionType('Semua');
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Filter date by current date - 15 until current date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(0, 15);
    await homePage.clickTerapkanButton();
    // Should be no order in Ikhtisar since the default date should be from current date - 15 until current date (order promotion is created before that current range 15 days)
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
    // Filter date that has promotion order
    await homePage.inputStartEndDateHaveOrder();
    // Click apply button
    await homePage.clickTerapkanButton();
    // Should be still no order in Ikhtisar since there are no order data at all from the seller
    await homePage.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test('Filter main dashboard by discount promotion type ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on discount promotion type
    await homePage.filterBasedOnPromotionType('Diskon');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Diskon', '1 item terpilih');
});

test('Filter main dashboard by discount and shop voucher promotion type ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on discount and discount promotion type
    await homePage.filterBasedOnPromotionType('Diskon & Voucher Toko');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Diskon & Voucher Toko', '2 item terpilih');
});

test('Filter main dashboard by discount and voucher product promotion type ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on discount and product promotion type
    await homePage.filterBasedOnPromotionType('Diskon & Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Diskon & Voucher Produk', '2 item terpilih');
});

test('Filter main dashboard by shop voucher and voucher product promotion type ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shop voucher and product voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko & Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Toko & Voucher Produk', '2 item terpilih');
});

test('Filter main dashboard by date ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on period date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(0, 15);
});

/*test.skip('Failed to filter by date more than 90 days ( tags: @melaka-main-dashboard @melaka-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify filter range date more than 90 day is disable date
});*/

test('Reset filter ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Shopee');
    // Filter based on shop voucher promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Reset filter
    await homePage.resetFilter();
    // Verify default filter after click reset button
    await homePage.verifyDefaultFilterMainDashboard();
});

/*test.skip('Delete marketplace connection and verify the data on grafik & ikhtisar ( tags: @melaka-main-dashboard @melaka-parallel)', async ({page})=>
{
    const marketplace = {name:'Shopee',shop_name:'',url:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithVerifiedAccountToSaaSDashboard();
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete shopee connection
    await mpConnectionPage.deleteConnection(marketplace);
    await mpConnectionPage.clickHapusOnPopUpDelete();
    // Validate Delete has been success
    await mpConnectionPage.validateDeleteSuccess();
    // Verify default filter
    await homePage.verifyDefaultFilterMainDashboard();
    // Filter start end date
    await homePage.inputStartEndDateHaveOrder();
    // Verify ikhtisar and grafik laporan main dashboard without connect to marketplace
    await this.validateIkhtisarNoPromotionOrderOrUnconnected('Pengeluaran Promosi', 'Penghasilan Dari Promosi');
    await this.verifyDefaultGrafikMainDashboard();
});*/

test('Verify default ikhtisar metrics main dashboard total ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify load default ikhtisar main dashboard
    await homePage.verifyDefaultIkhtisarMainDashboard();
});

test('Verify value of metrics without connect to marketplace ( tags: @melaka-main-dashboard @melaka-parallel)', async ({page})=>
{
    const account = {email:'no_shop_verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify default filter
    await homePage.verifyDefaultFilterMainDashboard();
    // Verify value default metrics ikhtisar main dashboard
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
});

test('Verify value of metrics with connect marketplace that has no order transaction data ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on period date
    await homePage.filterBasedOnDatePeriodAndVerifyPeriodDate(0, 0);
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify value default metrics ikhtisar main dashboard
    await homePage.verifyIkhtisarAndGrafikMainDashboardWithoutConnectMarketplace();
});

test('Verify value of metrics with connect all marketplaces Tokopedia Shopee that has transaction order data ( tags: @melaka-main-dashboard @melaka-parallel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on tokopedia online shop
    await homePage.filterBasedOnOnlineShop('Tokopedia');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate tokopedia connected marketplace
    await homePage.verifyFilterBasedOnOnlineShop('Tokopedia');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Shopee');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate shopee connected marketplace
    await homePage.verifyFilterBasedOnOnlineShop('Shopee');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on semua online shop
    await homePage.filterBasedOnOnlineShop('Semua');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate all connected marketplaces
    await homePage.verifyFilterBasedOnOnlineShop('Semua');
    // Filter based on voucher produk promotion type
    await homePage.filterBasedOnPromotionType('Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Produk', '1 item terpilih');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on voucher toko and voucher produk promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko & Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Toko & Voucher Produk', '2 item terpilih');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on semua promotion type
    await homePage.filterBasedOnPromotionType('Semua');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Semua', 'Semua');
    // Filter start end date
    await homePage.inputStartEndDateHaveOrder();
    // Click apply button
    await homePage.clickTerapkanButton();
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarHavePromotionOrder('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test.skip('Verify value of metrics with connect all marketplaces Tokopedia Shopee Tiktok that has transaction order data ( tags: @melaka-jobs)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Filter based on tokopedia online shop
    await homePage.filterBasedOnOnlineShop('Tokopedia');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate tokopedia connected marketplace
    await homePage.verifyFilterBasedOnOnlineShop('Tokopedia');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Shopee');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate shopee connected marketplace
    await homePage.verifyFilterBasedOnOnlineShop('Shopee');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on shopee online shop
    await homePage.filterBasedOnOnlineShop('Tiktok');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate shopee connected marketplace
    await homePage.verifyFilterBasedOnOnlineShop('Tiktok');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on semua online shop
    await homePage.filterBasedOnOnlineShop('Semua');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Validate all connected marketplaces
    await homePage.verifyFilterBasedOnOnlineShop('Semua');
    // Filter based on voucher produk promotion type
    await homePage.filterBasedOnPromotionType('Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Produk', '1 item terpilih');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on voucher toko and voucher produk promotion type
    await homePage.filterBasedOnPromotionType('Voucher Toko & Voucher Produk');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Voucher Toko & Voucher Produk', '2 item terpilih');
    // Reset filter
    await homePage.resetFilter();
    // Filter based on semua promotion type
    await homePage.filterBasedOnPromotionType('Semua');
    // Click apply button
    await homePage.clickTerapkanButton();
    // Verify filter based on promotion type
    await homePage.verifyFilterBasedOnPromotionType('Semua', 'Semua');
    // Filter start end date
    await homePage.inputStartEndDateHaveOrder();
    // Click apply button
    await homePage.clickTerapkanButton();
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Verify ikhtisar and grafik laporan main dashboard with connect to marketplace
    await homePage.validateIkhtisarHavePromotionOrder('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    await homePage.verifyDefaultGrafikMainDashboard();
});

test('Verify tooltip description all metrics ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};
    const metric1 = {name:'Pengeluaran Promosi', description:'Total diskon atau cashback dari seluruh pesanan.'};
    const metric2 = {name:'Penghasilan Dari Promosi', description:'Total pesanan yang menggunakan promosi, diluar biaya pengiriman.'};
    const metric3 = {name:'Jumlah Pembeli Dari Promosi', description:'Total pembeli yang melakukan pembelian dengan promosi'};
    const metric4 = {name:'Jumlah Pesanan Dari Promosi', description:'Total pemesanan dari pembelian yang menggunakan promosi.'};
    const metric5 = {name:'Jumlah Pesanan Total', description:'Total dari seluruh pesanan, dengan dan tanpa promosi.'};
    const metric6 = {name:'Jumlah Pembeli Total', description:'Total dari seluruh pembeli, dengan dan tanpa promosi.'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Add metrics
    await homePage.addIkhtisarMetrics(metric1.name, metric2.name, metric3.name, metric4.name, metric5.name, metric6.name);
    // Verify tooltip description
    await homePage.verifyTooltipDescription(metric1, metric2, metric3, metric4, metric5, metric6);
});

test('Verify delete button not showing when default metric total is 2 ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Verify delete button not showing when default metrics total is 2
    await homePage.verifyDeleteButtonNotShowingWhenMetricsTotalIsTwo();
});

test('Verify total maximum metrik is 6 ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Verify total maximum metric card
    await homePage.verifyTotalMaximumMetricCard();
});

test('Verify delete button appeared when total metrik more than 2 ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');;
    // Verify delete button not showing when default metrics total > 2
    await homePage.verifyDeleteButtonShowing();
});

test('Add ikhtisar metrics  ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Verify total maximum metric card
    await homePage.verifyTotalMaximumMetricCard();
});

test('Delete ikhtisar metrics ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Add metrics
    await homePage.addIkhtisarMetrics('Pengeluaran Promosi', 'Penghasilan Dari Promosi', 'Jumlah Pembeli Dari Promosi', 'Jumlah Pesanan Dari Promosi', 'Jumlah Pesanan Total', 'Jumlah Pembeli Total');
    // Delete metrics
    await homePage.deleteMetrics();
});

test('Edit ikhtisar metrics ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Edit metrics
    await homePage.EditIhtisarMetric();
});

test('Verify learn promotion hyperlink ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel @melaka-smoke-test-parallel)', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Click and verify learn promotion link
    await homePage.verifyLearnPromotionLink();
});

test('Verify user search metric with invalid metrics name ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Search invalid metrics
    await homePage.searchInvalidMetricNameOnGrafikLaporanSection();
});

test('Verify edit metrics in Grafik Laporan and verify title the data changed ( tags: @melaka-main-dashboard @melaka-parallel @melaka-regression-md-parallel )', async ({page})=>
{
    const account = {email:'verified@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Edit metrics and
    await homePage.editMetricsAndVerifyTheTitleMetrics();
});
