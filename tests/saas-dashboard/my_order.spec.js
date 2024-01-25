const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, landingPage, registerPage, loginPage, editProfilePage, homePage, mailtrapPage,
myOrderPage,mpConnectionPage, editProfileChangeEmailPage, env

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    registerPage = saaSDashboard.getRegisterPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    mpConnectionPage = saaSDashboard.getMarketplaceConnectionPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('User open the order list page without marketplace connection and verify info there is no data in the order list ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial @melaka-my-order-shopee @melaka-my-order-tokopedia @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:'akunf@mail.com', password:'Testingdev123!'};

    // SAAS-1537
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Open Marketplace Connection menu
    await homePage.clickKoneksiTokoOnlineMenu();
    // Validate no connected to the marketplace account
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate user can access other menu
    await homePage.clickEditProfileMenu();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate no marketplace connected popup in the order page
    await myOrderPage.verifyNoMPConnected();
    // Validate redirected to mp connection page after click goto
    await mpConnectionPage.validateWhenHaveNoConnectionPage();
});

test('User open the order list page after marketplace connected and there is no data in the order list then verify empty state info ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial @melaka-my-order-shopee @melaka-my-order-tokopedia @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:'saprudin@mail.com', password:'Testingdev123!'};

    // SAAS-1720
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate there is no order in the list
    await myOrderPage.verifyNoOrderInTheListWithAssertSyncOrderIsVisible();
});

test('Unverified user cannot access the order menu and hit direct order url ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial @melaka-my-order-shopee @melaka-my-order-tokopedia @melaka-my-order-tiktok )', async ({page})=>
{
    var new_user1 = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    var update_email_data = {email:randomizer.RandomEmail()}

    // SAAS-2010
    // Go to register page from login page
    test.slow();
    await loginPage.goToRegisterFromLoginPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user1);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // Go to my order page
    await homePage.goToMyOrderMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(new_user1);
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await new_user1.email);
    // Go to login page
    await loginPage.goToLoginPage();
    await homePage.checkNotificationReminder();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(new_user1);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate no marketplace connected popup in the order page
    await myOrderPage.verifyNoMPConnected();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(update_email_data);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(update_email_data);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    await homePage.seeUnverifiedPopupNotification();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Unverified user hit direct order url
    await homePage.hitDirectMyOrderUrl();
    await homePage.seeUnverifiedPopupNotification();
});

test.skip('Login using account that already connected to marketplace then change email and verify order list when the status account still in unverified ( tags: @melaka-my-order @melaka-my-order-shopee @melaka-my-order-tokopedia @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {name:'saprul inkole', email:'saprul@mail.com', phone:'+6287856788765', password:'Testingdev123!'}
    const account1 = {name:'saprul inkole', email:'saprul2@mail.com', phone:'+6287856788765', password:'Testingdev123!'}

    // SAAS-1519
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate there is no order in the list
    await myOrderPage.verifyNoOrderInTheList();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(account1);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(account1);
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyUnverifiedAccount(account1);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Click ubah email button
    await editProfilePage.clickUbahEmailButton();
    // Update email using random email and verify email success updated
    await editProfileChangeEmailPage.successUpdateEmail(account);
    // Update email using random email and verify email success updated in edit profile page
    await editProfilePage.verifyEmailSuccesUpdated(account);
    // Change unverified to verified account
    await editProfilePage.clickSendLinkVerificationNotificationBar();
    // Verify email on mailtrap
    await mailtrapPage.verifyEmail(await account.email);
    // Go to login page
    await loginPage.goToLoginPage();
    // Click edit profile menu from akunku menu (avatar)
    await homePage.clickEditProfileMenu();
    // Verify unverified icon email on edit profile page
    await editProfilePage.verifyVerifiedAccount(account);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate there is no order in the list
    await myOrderPage.verifyNoOrderInTheList();
});

test.skip('Verify order list that only connected to Shopee account ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate order list display Shopee only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Shopee');
    // Select New Order tab
    await myOrderPage.selectSpesificTab('Order Baru');
    // Validate order list display Shopee only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Shopee');
    // Select waiting for payment child tab
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    // Validate order list display waiting for payment only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Menunggu Pembayaran');
    // Select Unprocessed child tab
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Validate order list display waiting for waiting for courier information and waiting airway bill
    await detailPromoProduct.verifyOrderListOnlyParticularStatus('Menunggu Informasi Kurir', 'Menunggu Nomor Resi')
    // Select sent tab
    await myOrderPage.selectSpesificTab('Dikirim');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Dikirim', 'Menunggu Dikirim', 'Siap Diambil Pelanggan');
    // Select finished tab
    await myOrderPage.selectSpesificTab('Selesai');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Sampai', 'Order Selesai', 'Siap Diambil Pelanggan');
});

test.skip('Verify order list that only connected to Tokopedia account ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate order list display Tokopedia only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Tokopedia');
    // Select New Order tab
    await myOrderPage.selectSpesificTab('Order Baru');
    // Validate order list display Tokopedia only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Tokopedia');
    // Select waiting for payment child tab
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    // Validate order list display waiting for payment only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Menunggu Pembayaran');
    // Select Unprocessed child tab
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Validate order list display waiting for waiting for courier information and waiting airway bill
    await detailPromoProduct.verifyOrderListOnlyParticularStatus('Menunggu Informasi Kurir', 'Menunggu Nomor Resi')
    // Select sent tab
    await myOrderPage.selectSpesificTab('Dikirim');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Dikirim', 'Menunggu Dikirim', 'Siap Diambil Pelanggan');
    // Select finished tab
    await myOrderPage.selectSpesificTab('Selesai');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Sampai', 'Order Selesai', 'Siap Diambil Pelanggan');
});

test.skip('Verify order list connected to Tiktok account ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '576985968839723294999');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tiktok');
});

test.skip('Verify order list connected to Tiktok and Shopee account ( tags: @melaka-my-order @melaka-my-order-tiktok @melaka-my-order-shopee )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '576985968839723298999');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tiktok');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Shopee');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '230223R0GD0QN4999');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Shopee');
});

test.skip('Verify order list connected to Tiktok and Tokopedia account ( tags: @melaka-my-order @melaka-my-order-tiktok @melaka-my-order-tokopedia)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '576985968839723294999');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tiktok');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tokopedia');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', 'INV/20230221/MPL/3061809082');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tokopedia');
});

test.skip('Verify order list connected to Tiktok, Tokopedia and Shopee account ( tags: @melaka-my-order @melaka-my-order-tiktok @melaka-my-order-tokopedia @melaka-my-order-shopee)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '576985968839723291999');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tiktok');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tokopedia');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', 'INV/20230217/MPL/3053013498');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tokopedia');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Shopee');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '230223R0GD0QN4999');
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate online shop after apply single online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Shopee');
});

test.skip('Verify order list that connected to Shopee and Tokopedia account ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Filter Tokopedia Only
    // Validate order list display Tokopedia only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Tokopedia');
    // Select New Order tab
    await myOrderPage.selectSpesificTab('Order Baru');
    // Validate order list display Tokopedia only
    // Filter Tokopedia Only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Tokopedia');
    // Select waiting for payment child tab
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    // Validate order list display waiting for payment only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Menunggu Pembayaran');
    // Select Unprocessed child tab
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Validate order list display waiting for waiting for courier information and waiting airway bill
    await detailPromoProduct.verifyOrderListOnlyParticularStatus('Menunggu Informasi Kurir', 'Menunggu Nomor Resi')
    // Select sent tab
    await myOrderPage.selectSpesificTab('Dikirim');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Dikirim', 'Menunggu Dikirim', 'Siap Diambil Pelanggan');
    // Select finished tab
    await myOrderPage.selectSpesificTab('Selesai');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Sampai', 'Order Selesai', 'Siap Diambil Pelanggan');
    // Filter Shopee only
    // Validate order list display Shopee only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Shopee');
    // Select New Order tab
    await myOrderPage.selectSpesificTab('Order Baru');
    // Validate order list display Shopee only
    // Filter Tokopedia Only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Shopee');
    // Select waiting for payment child tab
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    // Validate order list display waiting for payment only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Menunggu Pembayaran');
    // Select Unprocessed child tab
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Validate order list display waiting for waiting for courier information and waiting airway bill
    await detailPromoProduct.verifyOrderListOnlyParticularStatus('Menunggu Informasi Kurir', 'Menunggu Nomor Resi')
    // Select sent tab
    await myOrderPage.selectSpesificTab('Dikirim');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Dikirim', 'Menunggu Dikirim', 'Siap Diambil Pelanggan');
    // Select finished tab
    await myOrderPage.selectSpesificTab('Selesai');
    // Validate order list display sent only
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Sampai', 'Order Selesai', 'Siap Diambil Pelanggan');
});

test.skip('Verify the order card that consist of 1 product and 1 variant from Tiktok ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Ayu Soraya'};
    const product1 = {name:'Kupon Timezone'};
    const variant1 = {name:'Kupon Timezone', sku:'-', price:'Rp 100', total:'x1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '576985968839723291999');
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
});

test('Verify the order card that consist of 1 product and 1 variant from Shopee ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Shopee', store_name:'Dummy Order'};
    const product1 = {name:'Jam weker'};
    const variant1 = {name:'Jam weker', sku:'JW-01', price:'Rp 10.000', total:'x1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '230223R0GD0QN4999');
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
});

test('Verify the order card that consist of 1 product and 3 variant from Shopee ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Shopee', store_name:'Dummy Order'};
    const product1 = {name:'Auto voucher baju kemeja'};
    const variant1 = {name:'Kemeja Sedang', sku:'KPA03', price:'Rp 250.000', total:'x1'};
    const variant2 = {name:'Kemeja panjang', sku:'KPA01', price:'Rp 100.000 ', total:'x1'};
    const variant3 = {name:'Kemeja pendek', sku:'KPA02', price:'Rp 150.000', total:'x1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '2302166TKPU7QU999');
    // Validate order card that have 1 product and 3 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3);
});

test('Verify the order card that consist of 1 product and 5 variant from Shopee ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Shopee', store_name:'Dummy Order'};
    const product1 = {name:'Kaos kaki'};
    const variant1 = {name:'Kuning', sku:'kk-kuning', price:'Rp 1.000', total:'x1'};
    const variant2 = {name:'Hitam', sku:'kk-hitam', price:'Rp 1.000', total:'x1'};
    const variant3 = {name:'Hijau', sku:'kk-hijau', price:'Rp 1.000', total:'x1'};
    const variant4 = {name:'Merah', sku:'kk-merah', price:'Rp 1.000', total:'x1'};
    const variant5 = {name:'Biru', sku:'kk-biru', price:'Rp 1.000', total:'x1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '2302179ESFK7VC999');
    // Validate order card that have 1 product and 5 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3, variant4, variant5);
});

test('Verify the order card that consist of 1 product and 1 variant from Tokopedia ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Tokopedia', store_name:'Dummy Order'};
    const product1 = {name:'new parfum tokped'};
    const variant1 = {name:'new parfum tokped', sku:'-', price:'Rp 1.000', total:'x1'};

    // Precondition Create new order using api / create dummy data in the order list
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', 'INV/20230221/MPL/3061809082');
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
});

test('Verify the order card that consist of 1 product and 2 variant from Tokopedia ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Tokopedia', store_name:'Dummy Order'};
    const product1 = {name:'Buku pelajaran'};
    const variant1 = {name:'Matematika', sku:'bp-matematika', price:'Rp 1.000', total:'x1'};
    const variant2 = {name:'Bahasa', sku:'bp-bahasa', price:'Rp 1.000', total:'x1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', 'INV/20230217/MPL/3053013498');
    // Validate order card that have 1 product and 2 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2);
});

test('Verify the order card that consist of 1 product and 5 variant from Tokopedia ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const marketplace_data = {marketplace_name:'Tokopedia', store_name:'Dummy Order'};
    const product1 = {name:'Kaos Polos'};
    const variant1 = {name:'Kuning', sku:'kp-kuning', price:'Rp 2.000', total:'x1'};
    const variant2 = {name:'Hitam', sku:'kp-hitam', price:'Rp 2.000', total:'x1'};
    const variant3 = {name:'Hijau', sku:'kp-hijau', price:'Rp 2.000', total:'x1'};
    const variant4 = {name:'Merah', sku:'kp-merah', price:'Rp 2.000', total:'x1'};
    const variant5 = {name:'Biru', sku:'kp-biru', price:'Rp 2.000', total:'x1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', 'INV/20230215/MPL/3049922290');
    // Validate order card that have 1 product and 5 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3, variant4, variant5);
});

test.skip('Validate popup contain for Tokpoedia pickup popup and click cancel button ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const address = 'Jln. Rabbit 12 No 22 Rt 11 Rw 12 Bandung Utara Bandung'

    // SAAS-1561
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate order list display Tokopedia only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Tokopedia');
    // Search by order id that have pickup delivery
    // Validate popup contain for Tokpoedia pickup popup and click cancel button
    await myOrderPage.validatePickupPopup(address);
});

test.skip('Validate popup contain for Tokopedia dropoff popup and click cancel button ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const valid_resi = '12823872989128'

    // SAAS-1590
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate order list display Tokopedia only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Tokopedia');
    // Search by order id that have dropoff delivery
    // Validate popup contain for Tokpoedia dropoff popup and click cancel button
    await myOrderPage.validateDropoffPopupTokopedia(valid_resi);
});

test.skip('Validate popup contain for Shopee available for two type of shipping validate Set Delivery popup contain ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1589
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Filter Tokopedia Only
    // Validate order list display Tokopedia only
    await myOrderPage.verifyOrderListOnlyDisplaySpesificMarketplace('Shopee');
    // Search by order id that have dropoff delivery
    // Validate popup contain for Tokpoedia dropoff popup and click cancel button
    await myOrderPage.validateSetDeliveryPopupContainShopee(valid_resi);
});

test.skip('Validate cancel popup content on order status that available can be cancelled and validate cancel order button is disable ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const shopee_order_id_for_paid_order = '123456789'
    const shopee_order_id_for_waiting_for_shipment_order = '123456789'
    const tokopedia_order_id_for_paid_order = '123456789'
    const tokopedia_order_id_for_waiting_for_shipment_order = '123456789'

    // SAAS-1589
    // SAAS-1644
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order from Shopee that have status paid by order id
    await myOrderPage.searchbyOrderId(shopee_order_id_for_paid_order);
    // Validate content cancel popup
    await myOrderPage.validateCancelOptionPopupAndCancelOrderIsDisable(shopee_order_id_for_paid_order);
    // Search order from Shopee that have status waiting for shipment by order id
    await myOrderPage.searchbyOrderId(shopee_order_id_for_waiting_for_shipment_order);
    // Validate content cancel popup
    await myOrderPage.validateCancelOptionPopupAndCancelOrderIsDisable(shopee_order_id_for_waiting_for_shipment_order);
    // Search order from Tokopedia that have status paid by order id
    await myOrderPage.searchbyOrderId(tokopedia_order_id_for_paid_order);
    // Validate content cancel popup
    await myOrderPage.validateCancelOptionPopupAndCancelOrderIsDisable(tokopedia_order_id_for_paid_order);
    // Search order from Tokopedia that have status waiting for shipment by order id
    await myOrderPage.searchbyOrderId(tokopedia_order_id_for_waiting_for_shipment_order);
    // Validate content cancel popup
    await myOrderPage.validateCancelOptionPopupAndCancelOrderIsDisable(tokopedia_order_id_for_waiting_for_shipment_order);
});

test('Input reason text more than 200 char ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const shopee_order_id_for_paid_order = '230223R0GD0QN4999'

    // SAAS-1589
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order from Shopee that have status paid by order id
    await myOrderPage.searchOrder('Order Id', shopee_order_id_for_paid_order);
    // Validate content cancel popup
    await myOrderPage.verifyMaximumLengthCancelReason();
});

test.skip('Validate user can cancel due to empty stock after select product and fill cancel reason ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const shopee_order_id_for_paid_order = '123456789'

    // SAAS-1589
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order from Shopee that have status paid by order id
    await myOrderPage.searchbyOrderId(shopee_order_id_for_paid_order);
    // Validate content cancel popup
    await myOrderPage.validateEnableToCancelOrderDueToEmptyStock(shopee_order_id_for_paid_order);
});

test.skip('User select all order that able to take an action then validate total order calculation is selected and action button ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const shopee_order_id_for_paid_order = '123456789'

    // SAAS-1589
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
    // Validate bulk action popup disappear when user go to the other page
    await myOrderPage.clickPaginationNextArrow();
    await myOrderPage.validateBulkActionPopupDisappeared();
    // Validate bulk action popup appeared when user go to the previous page
    await myOrderPage.clickPaginationNextArrow();
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
});

test.skip('User select all order from shopee that available to set pickup courier and do set pickup order bulky ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const address = 'Jln. Rabbit 12 No 22 Rt 11 Rw 12 Bandung Utara Bandung'
    const product1 = {order_id:'2716263', store_name :'avengers_store1', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds s', variant_name:'WMPlus Kuning', sku:'SUM-DRS-000001' };
    const product2 = {order_id:'2716264', store_name :'avengers_store2', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds m', variant_name:'WMPlus Merah', sku:'SUM-DRS-000002' };
    const product3 = {order_id:'2716265', store_name :'avengers_store3', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds l', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000003' };

    // SAAS-1754
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
    // Select bulk pickup action
    await myOrderPage.selectAvailableBulkPickupAction();
    // Validate popup contain for Tokpoedia pickup popup and click cancel button
    await myOrderPage.verifyProducttDataInTheBulkPopup(product1, product2, product3);
    await myOrderPage.validatePickupPopup(address);
});

test.skip('User select all order from shopee and tokopedia that available to set dropoff courier and do set dropoff order bulky shopee ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const address = 'Jln. Rabbit 12 No 22 Rt 11 Rw 12 Bandung Utara Bandung'
    const product1 = {order_id:'2716263', store_name :'avengers_store1', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds s', variant_name:'WMPlus Kuning', sku:'SUM-DRS-000001', action:'Drop off' };
    const product2 = {order_id:'2716264', store_name :'avengers_store2', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds m', variant_name:'WMPlus Merah', sku:'SUM-DRS-000002', action:'Drop off' };
    const product3 = {order_id:'2716265', store_name :'avengers_store3', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds l', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000003', action:'' };
    const product4 = {order_id:'2716266', store_name :'avengers_store4', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds xl', variant_name:'WMPlus Orange', sku:'SUM-DRS-000003', action:'' };

    // SAAS-1755
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
    // Select bulk dropoff action
    await myOrderPage.selectAvailableBulkPickupAction();
    // Validate popup product data contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProducttDataInTheBulkPopup(product1, product2, product3, product4);
    // Validate popup action contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProductActionInTheDropoffBulkPopup(product1, product2, product3, product4);
    await myOrderPage.verifyButtonInThePopup();
});

test.skip('User select all order from shopee that available to set dropoff courier and do set dropoff order bulky shopee ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const product1 = {order_id:'2716263', store_name :'avengers_store1', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds s', variant_name:'WMPlus Kuning', sku:'SUM-DRS-000001', action:'' };
    const product2 = {order_id:'2716264', store_name :'avengers_store2', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds m', variant_name:'WMPlus Merah', sku:'SUM-DRS-000002', action:'' };
    const product3 = {order_id:'2716265', store_name :'avengers_store3', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds l', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000003', action:'' };
    const product4 = {order_id:'2716266', store_name :'avengers_store4', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds xl', variant_name:'WMPlus Orange', sku:'SUM-DRS-000003', action:'' };

    // SAAS-1755
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
    // Select bulk dropoff action
    await myOrderPage.selectAvailableBulkPickupAction();
    // Validate popup product data contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProducttDataInTheBulkPopup(product1, product2, product3, product4);
    // Validate popup action contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProductActionInTheDropoffBulkPopup(product1, product2, product3, product4);
    await myOrderPage.verifyButtonInThePopup();
});

test.skip('User select all order from tokopedia that available to set dropoff courier and do set dropoff order bulky shopee ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const product1 = {order_id:'2716263', store_name :'avengers_store1', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds s', variant_name:'WMPlus Kuning', sku:'SUM-DRS-000001', action:'' };
    const product2 = {order_id:'2716264', store_name :'avengers_store2', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds m', variant_name:'WMPlus Merah', sku:'SUM-DRS-000002', action:'' };
    const product3 = {order_id:'2716265', store_name :'avengers_store3', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds l', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000003', action:'' };
    const product4 = {order_id:'2716266', store_name :'avengers_store4', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds xl', variant_name:'WMPlus Orange', sku:'SUM-DRS-000003', action:'' };

    // SAAS-1755
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
    // Select bulk dropoff action
    await myOrderPage.selectAvailableBulkPickupAction();
    // Validate popup product data contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProducttDataInTheBulkPopup(product1, product2, product3, product4);
    // Validate popup action contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProductActionInTheDropoffBulkPopup(product1, product2, product3, product4);
    await myOrderPage.verifyButtonInThePopup();
});

test.skip('User select all order from shopee and tokopedia that available to bulky cancel order ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const product1 = {order_id:'2716263', store_name :'avengers_store1', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds s', variant_name:'WMPlus Kuning', sku:'SUM-DRS-000001', action:'' };
    const product2 = {order_id:'2716264', store_name :'avengers_store2', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds m', variant_name:'WMPlus Merah', sku:'SUM-DRS-000002', action:'' };
    const product3 = {order_id:'2716265', store_name :'avengers_store3', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds l', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000003', action:'' };
    const product4 = {order_id:'2716266', store_name :'avengers_store4', product_name:'Baseus Encok WM01 True Wireless Bluetooth Earphone Mini Earbuds xl', variant_name:'WMPlus Orange', sku:'SUM-DRS-000003', action:'' };

    // SAAS-1756
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.validateBulkActionBarAfterSelectAllOrder();
    // Select bulk dropoff action
    await myOrderPage.selectAvailableBulkPickupAction();
    // Validate popup product data contain for Shopee & Tokpoedia in the dropoff popup
    await myOrderPage.verifyProducttDataInTheBulkPopup(product1, product2, product3, product4);
    // Validate cancel option out of range
    await myOrderPage.verifyCancelBasedOnReason('Area di Luar jangkauan');
    await myOrderPage.verifyButtonInThePopup();
    // Validate cancel cod not available
    await myOrderPage.verifyCancelBasedOnReason('COD Tidak Tersedia');
    await myOrderPage.verifyButtonInThePopup();
    // Validate cancel request from buyer
    await myOrderPage.verifyCancelBasedOnReason('Pembeli Mengajukan Pembatalan');
    await myOrderPage.verifyButtonInThePopup();
    // Validate cancel due to empty stock
    await myOrderPage.verifyCancelBasedOnReason('Stok Habis (Semua stok akan dianggap habis di dalam order)');
    await myOrderPage.verifyButtonInThePopup();
});

test('User hover the order creation time then see the exact date time of order created and hover order price( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const creation_order_time = 'Waktu order dibuat 23 Feb 2023 11.19 WIB'
    const order_price_info = 'Tidak termasuk biaya Ongkos Kirim. Lihat detail pesanan untuk informasi lebih lengkap.'

    // SAAS-1654
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Check all order using choose all checkbox and valdiate bulk action bar
    await myOrderPage.hoverOrderCreationAndSeeExactDateTime(creation_order_time);
    // Validate tooltip order price
    await myOrderPage.hoverOrderPrice(order_price_info);
});

test.skip('Reset search field ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-3443
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search less than 3 char
    await myOrderPage.searchOrder('Order Id', '22');
    await myOrderPage.validateHintText();
    // Search using invalid order id and no result found
    await myOrderPage.searchOrder('Order Id', 'absa2uu');
    await myOrderPage.validateNoSearchResultFound();
    // Reset search field
    await myOrderPage.validateResetSearch();
});

test('Search order based on No Order ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const order_1 = {order_id:'INV/20230221/MPL/3061809082', order_status:'Sudah Dibayar', marketplace:'Tokopedia', store_name:'Dummy Order', product_name:'new parfum tokped', variant_name:'new parfum tokped', sku:'-', product_price:'Rp 1.000', total_order:'1', total_order_price:'Rp 1.000'};
    const order_2 = {order_id:'230221JWQ7C423999', order_status:'Order Selesai', marketplace:'Shopee', store_name:'Dummy Order', product_name:'Sepatu kets', variant_name:'Merah', sku:'SKB02', product_price:'Rp 250.000', total_order:'1', total_order_price:'Rp 250.000'};
    const order_3 = {order_id:'INV/20230217/MPL/3054039626', order_status:'Sudah Dibayar', marketplace:'Tokopedia', store_name:'Dummy Order', product_name:'cargo pants oms', variant_name:'cargo pants oms', sku:'CPO01', product_price:'Rp 1.600', total_order:'1', total_order_price:'Rp 1.600'};

    // SAAS-3443
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order based on order id with less than 3 char
    await myOrderPage.searchOrder('No. Order', '32');
    await myOrderPage.validateHintText();
    // Search order based on valid order id in "Semua" tab
    await myOrderPage.searchOrder('No. Order', await order_1.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_1);
    // Search order based on valid order id in particular tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('No. Order', await order_2.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_2);
    // Search order based on valid order id in particular child tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.searchOrder('No. Order', await order_3.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_3);
    // Search order by input order id whose status is outside of the particular tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('No. Order', await order_3.order_id);
    await myOrderPage.validateNoSearchResultFound();
    // Search order using no order type and using awb value
    await myOrderPage.selectSpesificTab('Semua');
    await myOrderPage.searchOrder('AWB', await order_3.order_id);
    await myOrderPage.validateNoSearchResultFound();
});

test.skip('Search order based on Invoice ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const order_1 = {invoice_number:'INV/20230308/MPL/3096578775', order_id:'12323232', order_status:'Batal', marketplace:'Tokopedia', store_name:'avengers_store130', product_name:'TWS Buildup Ave 130', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000001', product_price:'Rp800.000', total_order:'1', total_order_price:'Rp820.000'};
    const order_2 = {invoice_number:'INV/20230308/MPL/3096578776', order_id:'12323233', order_status:'Selesai', marketplace:'Tokopedia', store_name:'avengers_store130', product_name:'TWS Buildup Ave 130', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000001', product_price:'Rp800.000', total_order:'1', total_order_price:'Rp820.000'};
    const order_3 = {invoice_number:'INV/20230308/MPL/3096578777', order_id:'12323234', order_status:'Menunggu Pembayaran', marketplace:'Tokopedia', store_name:'avengers_store130', product_name:'TWS Buildup Ave 130', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000001', product_price:'Rp800.000', total_order:'1', total_order_price:'Rp820.000'};

    // SAAS-3443
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order based on order id with less than 3 char
    await myOrderPage.searchOrder('Invoice', '32');
    await myOrderPage.validateHintText();
    // Search order based on valid order id in "Semua" tab
    await myOrderPage.searchOrder('Invoice', await order_1.invoice_number);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_1);
    // Search order based on valid order id in particular tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('Invoice', await order_2.invoice_number);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_2);
    // Search order based on valid order id in particular child tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    await myOrderPage.searchOrder('Invoice', await order_3.invoice_number);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_3);
    // Search order by input order id whose status is outside of the particular tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('Invoice', await order_2.invoice_number);
    await myOrderPage.validateNoSearchResultFound();
});

test('Search order based on AWB ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const order_1 = {awb_number:'RESI230223RJJR1XX2999', order_id:'230223RJJR1XX2999', order_status:'Menunggu Dikirim', marketplace:'Shopee', store_name:'Dummy Order', product_name:'Product order discount case xiaomi', variant_name:'Product order discount case xiaomi', sku:'', product_price:'Rp 10.000', total_order:'1', total_order_price:'Rp 10.000'};
    const order_2 = {awb_number:'RESI230221KB3W0HT2999', order_id:'230221KB3W0HT2999', order_status:'Dikirim', marketplace:'Shopee', store_name:'Dummy Order', product_name:'Product order voucher shop kaos polos', variant_name:'Product order voucher shop kaos polos', sku:'', product_price:'Rp 1.000', total_order:'1', total_order_price:'Rp 1.000'};
    const order_3 = {awb_number:'456728626264', order_id:'12323234', order_status:'Menunggu Pembayaran', marketplace:'Tokopedia', store_name:'avengers_store130', product_name:'TWS Buildup Ave 130', variant_name:'WMPlus Merah Muda', sku:'SUM-DRS-000001', product_price:'Rp800.000', total_order:'1', total_order_price:'Rp820.000'};

    // SAAS-3443
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order based on order id with less than 3 char
    await myOrderPage.searchOrder('AWB', '32');
    await myOrderPage.validateHintText();
    // Search order based on valid order id in "Semua" tab
    await myOrderPage.searchOrder('AWB', await order_1.awb_number);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_1);
    // Search order based on valid order id in particular tab
    await myOrderPage.selectSpesificTab('Dikirim');
    await myOrderPage.searchOrder('AWB', await order_2.awb_number);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_2);
    // Search order by input order id whose status is outside of the particular tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('AWB', await order_2.awb_number);
    await myOrderPage.validateNoSearchResultFound();
    // Search order using no order type and using awb value
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('No. Order', await order_2.awb_number);
    await myOrderPage.validateNoSearchResultFound();
});

test('Validate default selecting after click my Order menu is in all tab ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search order based on valid order id in particular tab
    await myOrderPage.selectSpesificTab('Selesai');
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
});

test('Validate total order on all tab after click other tab ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Get total order on all tab
    await myOrderPage.getTotalOrderInTheParticularTab();
});

test('Validate problematic order card ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const shopee_order_id = '2211140WTUCASJ999'
    const tokopedia_order_id = 'INV/20230215/MPL/3049973284'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Shopee order based on order id
    await myOrderPage.searchOrder('Order Id', shopee_order_id);
    // Validate problematic order card
    await myOrderPage.validateProblematicOrder(shopee_order_id, 'Shopee');
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tokopedia_order_id);
    // Validate problematic order card
    await myOrderPage.validateProblematicOrder(tokopedia_order_id, 'Tokopedia');
});

test('Validate print shipping label button is enable when status order is waiting awb input for tokopedia ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tokopedia_order_id = 'INV/20230327/MPL/1416341127999'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tokopedia_order_id);
    // Validate problematic order card
    await myOrderPage.validatePrintShippingLabelEnable();
});

test('Validate total order data in order detail ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tokopedia_order_id = 'INV/20230221/MPL/3061809082'
    const marketplace_data = {marketplace_name:'Tokopedia', store_name:'Dummy Order'};
    const product1 = {name:'new parfum tokped'};
    const variant1 = {name:'new parfum tokped', sku:'-', price:'Rp 1.000', total:'x1'};
    const delivery = {provider:'Pos Indonesia Pos Reguler', fee: 'Rp 8.500'}
    const price = {paid:'Rp 9.500', order:'Rp 1.000'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tokopedia_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetail(tokopedia_order_id, marketplace_data, delivery, price, variant1);
});

test('[Defect - SAAS-11380]Validate reseller on cancel with voucher and buyer note ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '5006661615800'
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:'[36] LEA BOW'};
    const variant1 = {name:'JAMBU', sku:'2238402', price:'Rp 360', total:'x2'};
    const variant2 = {name:'DUKU', sku:'2238401', price:'Rp 360', total:'x1'};
    const variantDetail1 = {name:'[36] LEA BOW JAMBU', sku:'2238402', price:'Rp 360', total:'x2'};
    const variantDetail2 = {name:'[36] LEA BOW DUKU', sku:'2238401', price:'Rp 360', total:'x1'};
    const delivery = {awb:'123456789', tracking:'https://cekresi.jne.co.id/123456789', fee: 'Rp 10.000'};
    const price = {paid:'Rp 10.980', order:'Rp 980'};
    const voucher = {name:'[DISKON100]', amount:'-Rp 100'};
    const buyer_notes = 'please send it immediately';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2);
    await myOrderPage.verifyListResellerAwbAndTracking(delivery);
    // Validate Order Cancel - Dibatalkan tab
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificChildTab('Dibatalkan');
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2);
    await myOrderPage.verifyListResellerAwbAndTracking(delivery);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetailReseller(reseller_order_id, marketplace_data, delivery, price, variantDetail1, variantDetail2);
    await myOrderPage.validateDataOrderVoucher(voucher);
    await myOrderPage.validateDataOrderBuyerNotes(buyer_notes);
    await myOrderPage.verifyDetailResellerAwbAndTracking(delivery);
});

test('Validate reseller on paid without voucher and without buyer note then try cancel order ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '4968180351160';
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:'[36] KNOT HAT'};
    const variant1 = {name:'Default Title', sku:'21031008', price:'Rp 360', total:'x5'};
    const delivery = {fee: 'Rp 10.000'};
    const price = {paid:'Rp 11.800', order:'Rp 1.800'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Baru - Menunggu Pembayaran tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate reseller cancel options and back to order list
    await myOrderPage.validateResellerCancelOptionPopup();
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateDataOrderDetailReseller(reseller_order_id, marketplace_data, delivery, price, variant1);
});

test.skip('Validate open Whatsapp web if brand open Melaka from web desktop and click Kontak CS button ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '';
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {fee: ''};
    const price = {paid:'', order:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Baru - Menunggu Pembayaran tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate order card that have info produk ini hilang
    await myOrderPage.validateLostProductInfoIsVisible();
    // Validate click Kontak CS to open Whatsapp Web
    await myOrderPage.clickKontakCSbutton();
    await myOrderPage.validateKontakCsWhatsappWeb();
    await this.page.click(this.order_card_kontak_cs_button, {timeout:5000});

});

test('Validate reseller set up shipping ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '4968180351160';
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:'[36] KNOT HAT'};
    const variant1 = {name:'Default Title', sku:'21031008', price:'Rp 360', total:'x5'};
    const delivery = {provider:'-', fee: 'Rp 10.000'};
    const price = {paid:'Rp 11.800', order:'Rp 1.800'};
    const awb_number = '1234567890';
    const courier = 'anteraja';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Baru - Belum Diproses tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate set delivery for reseller
    await myOrderPage.validateSetDeliveryPopupReseller(awb_number, courier);
    // Validate back to order list again
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
});

test.skip('Validate AnterAja as courier auto selection, courier info order card and courier info order detail if reseller select AnterAja as courier method shipping ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '';
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {provider:'-', fee: ''};
    const price = {paid:'', order:''};
    const awb_number = '';
    const courier = 'AnterAja';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Baru - Belum Diproses tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate set delivery for reseller
    await myOrderPage.validateResellerCourierAutoSelect(awb_number, courier);
    // Click Simpan to do Atur Pengiriman
    await myOrderPage.clickAturPengirimanSimpanOrBatalkan(true);
    // Validate back to order list again
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    await myOrderPage.verifyListResellerAwbAndTracking(delivery);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateDataOrderDetailReseller(reseller_order_id, marketplace_data, delivery, price, variant1);
    await myOrderPage.validateDeliveryProvider(delivery);
});

test('Validate order history from paid until retur ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-1 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '5004382339256';
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:'[36] BABY BOOTIES'};
    const variant1 = {name:'JAMBU-ONE SIZE', sku:'2130009', price:'Rp 440', total:'x1'};
    const delivery = {provider:'-', fee: 'Gratis'};
    const price = {paid:'Rp 440', order:'Rp 440'};
    const awb_number = '123123123123';
    const tracking_link = ' ';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Batal - Bermasalah tab
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificChildTab('Dibatalkan');
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // await myOrderPage.verifyListResellerAwbAndTracking(awb_number, tracking_link);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    // await myOrderPage.validateDataOrderDetail(reseller_order_id, marketplace_data, delivery, price, variant1);
    await myOrderPage.validateSpecificOrderHistory('Sudah Dibayar');
    await myOrderPage.validateSpecificOrderHistory('Order Selesai');
    await myOrderPage.validateSpecificOrderHistory('Butuh Resolusi');
    await myOrderPage.validateSpecificOrderHistory('Order Telah Diretur');
});

test('Validate order button seller center visible on order detail ( tags: @melaka-my-order @smoke-test-melaka-my-order-list-parallel-2 @melaka-regression-serial )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const reseller_order_id = '4968180351160';
    const marketplace_data = {marketplace_name:'Melaka Market', store_name:'Bohopanna'};
    const product1 = {name:'[36] KNOT HAT'};
    const variant1 = {name:'Default Title', sku:'21031008', price:'Rp 360', total:'5'};
    const delivery = {provider:'-', fee: 'Rp 10.000'};
    const price = {paid:'Rp 11.800', order:'Rp 1.800'};
    const checkbox_available = false;
    const lihat_seller_center_available = false;

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Baru - Belum Diproses tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', reseller_order_id);
    // Validate checkbox availability that should be not visible
    await myOrderPage.verifyOrderListCheckbox(checkbox_available);
    // Validate lihat seller center state
    await myOrderPage.clickOrderDetail();
    await myOrderPage.verifyLihatSellerCenter(lihat_seller_center_available);
});

// Skeleton automation of Reseller OMS
test.skip('Brand search reseller order ( tags: @melaka-my-order)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const order_waiting_payment = {order_id:'', order_status:'Menunggu Pembayaran', marketplace:'Melaka Market', store_name:'Bohopanna', product_name:'', variant_name:'', sku:'', product_price:'', total_order:'', total_order_price:''}; // empty data will be updated later
    const order_paid = {order_id:'', order_status:'Sudah Dibayar', marketplace:'Melaka Market', store_name:'Bohopanna', product_name:'', variant_name:'', sku:'', product_price:'', total_order:'', total_order_price:''}; // empty data will be updated later
    const order_completed = {order_id:'', order_status:'Order Selesai', marketplace:'Melaka Market', store_name:'Bohopanna', product_name:'', variant_name:'', sku:'', product_price:'', total_order:'', total_order_price:''}; // empty data will be updated later
    const order_cancelled = {order_id:'', order_status:'Batal', marketplace:'Melaka Market', store_name:'Bohopanna', product_name:'', variant_name:'', sku:'', product_price:'', total_order:'', total_order_price:''}; // empty data will be updated later

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order based on order id with less than 3 char
    await myOrderPage.searchOrder('No. Order', '12');
    await myOrderPage.validateHintText();
    // Search order based on valid order id in tab Order Baru - Menunggu Pembayaran
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    await myOrderPage.searchOrder('No. Order', order_waiting_payment.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_waiting_payment);
    // Search order based on valid order id in tab Order Baru - Belum Diproses
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.searchOrder('No. Order', order_paid.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_paid);
    // Search order based on valid order id in tab Order Selesai
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('No. Order', order_completed.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_completed);
    // Search order based on valid order id in tab Order Batal - Dibatalkan
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Dibatalkan');
    await myOrderPage.searchOrder('No. Order', order_cancelled.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_cancelled);
    // Search order based on valid order id in tab Semua
    await myOrderPage.searchOrder('No. Order', order_completed.order_id);
    await myOrderPage.validateOrderIdExistInTheOrderList(order_completed.order_id);
    // Search order using no order type and using AWB value
    await myOrderPage.selectSpesificTab('Semua');
    await myOrderPage.searchOrder('AWB', order_completed.order_id);
    await myOrderPage.validateNoSearchResultFound();
});

test('Validate default filter popup ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default filter when user on "Semua" tab
    await myOrderPage.validateDefaultFilterOnParticularTab('Semua');
    // Validate default filter when user on "Order Baru" tab
    await myOrderPage.validateDefaultFilterOnParticularTab('Order Baru');
    // Validate default filter when user on "Dikirim" tab
    await myOrderPage.validateDefaultFilterOnParticularTab('Dikirim');
    // Validate default filter when user on "Selesai" tab
    await myOrderPage.validateDefaultFilterOnParticularTab('Selesai');
    // Validate default filter when user on "Batal" tab
    await myOrderPage.validateDefaultFilterOnParticularTab('Batal');
});

test('Validate cancel filter ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Cancel filter
    await myOrderPage.cancelFilter();
});

test('Validate dropdown list Toko Online when user connect to multiple marketplace ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Validate dropdown list if Tokopedia & Shopee marketplace connected to Melaka
    await myOrderPage.verifyConnectedMarketplaceFilterOms('Shopee', 'Tokopedia');
});

test('Validate dropdown list Toko Online when user only connect to one marketplace only ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Validate dropdown list if only Shopee marketplace connected to Melaka
    await myOrderPage.verifyConnectedMarketplaceFilterOms('Shopee');
    // Validate dropwown list if Tokopedia marketplace not connected to Melaka
    await myOrderPage.verifyUnconnectedMarketplaceFilterOms('Tokopedia');
});

test('Validate grouping status in the dropdown list status ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Validate grouping status in the dropdown list status
    await myOrderPage.validateGroupingStatusInDropdownList();
});

test('Validate reset filter ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Cancel filter
    await myOrderPage.resetFilter();
});

test.skip('Validate submission filter based on Catatan Pembeli ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose filter Buyer Notes
    await myOrderPage.chooseBuyerNotesFilter('Ya');
    // Apply filter
    await myOrderPage.applyFilter();
    // Validate buyer notes after filter in the order list
    await myOrderPage.validateOrderThatHaveBuyerNotes();
});

test('Validate submission filter based on single Online Shop ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const tokopedia_shop_name_data = {marketplace:'Tokopedia', shop_name:'SellerAPI-SaaS Staging'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Filter spesific shop name
    await myOrderPage.filterSpesificShopName(tokopedia_shop_name_data.marketplace, tokopedia_shop_name_data.shop_name);
    // Validate result filter
    await myOrderPage.validateOrderResultAfterFilter(tokopedia_shop_name_data.shop_name);
});

test.skip('Validate submission filter based on multiple Online Shop ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose multiple filter by online shop
    await myOrderPage.chooseOnlineShopFilter('Tokopedia', 'Shopee');
    // Apply filter
    await myOrderPage.applyFilter();
    // Validate online shop after apply multiple online shop filter in the order list
    await myOrderPage.validateOnlineShopeFilterInTheOrderList('Tokopedia', 'Shopee');
});

test('Validate submission filter based on single Delivery Provider ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by delivery provider
    await myOrderPage.chooseDeliveryCourierFilter('SiCepat REG');
    // Apply filter
    await myOrderPage.applyFilter();
    // Validate delivery provider after apply single delivery courier filter in the order list
    await myOrderPage.validateDeliveryProviderFilterInTheOrderList('SiCepat REG');
});

test.skip('Validate submission filter based on multiple Delivery Provider ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose multiple filter by delivery provider
    await myOrderPage.chooseDeliveryCourierFilter('Sicepat', 'JNE');
    // Apply filter
    await myOrderPage.applyFilter();
    // Validate delivery provider after apply multiple delivery courier filter in the order list
    await myOrderPage.validateDeliveryProviderFilterInTheOrderList('Sicepat', 'JNE');
});

test('Validate submission filter based on single Status ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by status
    await myOrderPage.chooseStatusFilter('Order Dibuat');
    // Apply filter
    await myOrderPage.applyFilter();
    // Validate status after apply single status filter in the order list
    await myOrderPage.validateStatusFilterInTheOrderList('Order Dibuat');
});

test.skip('Validate submission filter based on multiple Status ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // SAAS-1484
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose multiple filter by status
    await myOrderPage.chooseStatusFilter('Menunggu Pembayaran', 'Sudah Dibayar');
    // Apply filter
    await myOrderPage.applyFilter();
    // Validate status after apply multiple status filter in the order list
    await myOrderPage.validateStatusFilterInTheOrderList('Menunggu Pembayaran', 'Sudah Dibayar');
});

test('Validate speed metrics if no order data ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_AJ_EMPTY_DATA_USERNAME'], password:process.env[env+'_AJ_EMPTY_DATA_PASSWORD']}

    // SAAS-1491
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate speed metrics feature in the order list page
    await myOrderPage.validateSpeedMetricsInTheOrderList();
});

test('Validate speed metrics if there is order data ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1491
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate speed metrics feature in the order list page
    await myOrderPage.validateSpeedMetricsInTheOrderList();
});

test('Validate default sort pop up ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1485
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default sort popup in the order list page
    await myOrderPage.validateDefaultSortPopup();
});

test('[Defect SAAS-9348] - Validate sort order based on spesific sort option ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1485
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Choose sort order based on oldest order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Order Terlama');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should older order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Order Terlama');
    // Choose sort order based on newest order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Order Terbaru');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should newest order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Order Terbaru');
    // Choose sort order based on smallest total order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Total Pendapatan Terkecil');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should smallest total order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Total Pendapatan Terkecil');
    // Choose sort order based on biggest total order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Total Pendapatan Terbesar');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should biggest total order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Total Pendapatan Terbesar');
    // Choose sort order based on recomendation order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Rekomendasi');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should recomendation order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Rekomendasi');
});

test('Validate cancel sort ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1485
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Choose sort order based on oldest order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Order Terlama');
    // Validate active sort should recomendation after cancel sort
    await myOrderPage.validateActiveSortAfterCancel();
});

test('[Defect SAAS-9348] - Validate sort order will be reset when move to other tab ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1485
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Choose sort order based on oldest order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Order Terlama');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should older order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Order Terlama');
    // Move to sent tab
    await myOrderPage.selectSpesificTab('Selesai');
    // Validate selected sort default
    await myOrderPage.validateActiveSortInTheOrderList('Rekomendasi')
    // Validate active sort should reset to default recomendation sort option
    await myOrderPage.validateSortOptionSelected('Rekomendasi');
});

test('[Defect SAAS-9348] - Validate reset sort order to default ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1485
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Choose sort order based on oldest order option
    await myOrderPage.chooseSortOrderBasedOnSpesificOption('Order Terlama');
    // Click apply sort button
    await myOrderPage.clickApplySortButton();
    // Validate active sort should older order in the order list page
    await myOrderPage.validateActiveSortInTheOrderList('Order Terlama');
    // Reset sort order to default
    await myOrderPage.resetSortOrderToDefault();
});

test.skip('Validate export data with total order data more than 5000 ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate export data with total order more than 5000
    await myOrderPage.validateExportDataWithDataMoreThanlimit();
});

test('Validate export order data in Sent tab ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Select Sent tab
    await myOrderPage.selectSpesificTab('Dikirim');
    // Validate export order data in Sent tab
    await myOrderPage.validateExportDataPopupStatusOnSpesificTab('Dikirim');
});

test('Validate export order data in Unpaid child tab ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Select New Order tab
    await myOrderPage.selectSpesificTab('Order Baru');
    // Select Unpaid child tab
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    // Validate export order data in Unpaid child tab
    await myOrderPage.validateExportDataPopupStatusOnSpesificChildTab('Menunggu Pembayaran');
});

test('Validate export order popup with no data order ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'saprudin@mail.com', password:'Testingdev123!'};

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate export data when the total order is 0
    await myOrderPage.validateExportDataWhenTotalOrderIsZero();
});

test('Validate export order popup without filter implemented ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Select Sent tab
    await myOrderPage.validateExportDataWithoutFilter();
});

test('Validate last export date in the export order popup ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate export data when the total order is 0
    await myOrderPage.validateExportDataLastExport();
});

test('Validate export order popup with implemented ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const status_filter = ['Status','Menunggu Pembayaran']
    const delivery_provider_filter = ['Jasa Pengiriman','TIKI']
    const buyer_notes_filter = ['Catatan Pembeli','Ya']
    const online_shop_filter = ['Toko Online','Tokopedia','SellerAPI-SaaS Staging']
    const print_status_filter = ['Status Cetak', 'Belum Dicetak']

    // SAAS-1486
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by status
    await myOrderPage.chooseStatusFilter(status_filter[1]);
    // Choose single filter by delivery provider
    await myOrderPage.chooseDeliveryCourierFilter(delivery_provider_filter[1]);
    // Choose filter Buyer Notes
    // await myOrderPage.chooseBuyerNotesFilter(buyer_notes_filter[1]); // this feature still on development
    // Choose filter print status
    await myOrderPage.choosePrintStatus(print_status_filter[1]);
    // Choose single filter by online shop
    // await myOrderPage.chooseOnlineShopFilter(online_shop_filter[1]);
    await myOrderPage.filterSpesificShopName(online_shop_filter[1], online_shop_filter[2]);
    // Click Export Data button
    await myOrderPage.clickExportDataButtton();
    // Validate export data with status filter
    await myOrderPage.validateExportDataWithFilter(status_filter[0], status_filter[1]);
    // Validate export data with status filter
    await myOrderPage.validateExportDataWithFilter(delivery_provider_filter[0], delivery_provider_filter[1]);
    // Validate export data with buyer notes filter
    // await myOrderPage.validateExportDataWithFilter(buyer_notes_filter[0], buyer_notes_filter[1]); // this feature still on development
    // Validate export data with online shop filter
    await myOrderPage.validateExportDataWithFilter(online_shop_filter[0], online_shop_filter[1], online_shop_filter[2]);
});

test.skip('Validate selected shipping plan pickup and dropoff will be displayed in the order card after success set shipping pickup plan on desktop ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '2302166TKPU7QU999');
    // Validate order card that have selected pickup shipping plan
    await myOrderPage.validateShippingpickupLabel('Pickup');
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '2302166TKPU7QU999');
    // Validate order card that have selected pickup shipping plan
    await myOrderPage.validateShippingpickupLabel('Dropoff');
});

test.skip('Validate problematic order card due to stock problem ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search by order id
    await myOrderPage.searchOrder('Order Id', '2302166TKPU7QU999');
    // Validate problematic order card due to stock problem
    await myOrderPage.validateProblematicOrderCardDueToProblemStock();
});

test.skip('Validate default automatic processing in the order card ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate automatic processing on "Belum Diproses" child tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.validateAutomaticProcessingInTheOrderCard();
});

test.skip('Validate online shop dropdown list based on marketplace connection ( tags: @melaka-my-order )', async ({page})=>
{
    const accounta = {email:'akuna@mail.com', password:'Testingdev123!'};
    const accountb = {email:'akunb@mail.com', password:'Testingdev123!'};

    // Login to Melaka dashboard using account a
    await loginPage.loginWithCertainAccountToSaaSDashboard(accounta.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate automatic processing on "Belum Diproses" child tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.validateOnlineShopBasedOnMpConnected('Shopee', 'Tokopedia');
    // Logout
    await homePage.clickKeluarMenu();
    // Login to Melaka dashboard using account a
    await loginPage.loginWithCertainAccountToSaaSDashboard(accountb.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate automatic processing on "Belum Diproses" child tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Validate only shopee appeared in the dropdown online shop list account b
    await myOrderPage.validateOnlineShopBasedOnMpConnected('Shopee');
    // Validate only tokopedia not appeared in the dropdown online shop list account b
    await myOrderPage.validateOnlineShopBasedOnMpNotConnected('Tokopedia');
});

test.skip('Validate automatic processing active and inactive in the order card ( tags: @melaka-my-order )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate automatic processing on "Belum Diproses" child tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.validateAutomaticProcessingActiveAndInactive();
});

test('Validate tooltip description for all status on order card ( tags: @melaka-my-order @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', '2211140WTUCASJ999');
    // Validate tooltip description for order that has status created
    await myOrderPage.validateTooltipDescription('CREATED');
    // Search order that have status waiting_3pl by order id
    await myOrderPage.searchOrder('Order Id', '230222NB02G7B3999');
    // Validate tooltip description for order that has status waiting_3pl
    await myOrderPage.validateTooltipDescription('WAITING_3PL');
    // Search order that have status paid by order id
    await myOrderPage.searchOrder('Order Id', '1510256540999');
    // Validate tooltip description for order that has status paid
    await myOrderPage.validateTooltipDescription('PAID');
    // Search order that have status accepted by order id
    await myOrderPage.searchOrder('Order Id', '1507255750999');
    // Validate tooltip description for order that has status accepted
    await myOrderPage.validateTooltipDescription('ACCEPTED');
    // Search order that have status invalid_awb_input by order id
    await myOrderPage.searchOrder('Order Id', '2211143A1XFEEE999');
    // Validate tooltip description for order that has status invalid_awb_input
    await myOrderPage.validateTooltipDescription('INVALID_AWB_INPUT');
    // Search order that have status rejected_awb_input by order id
    await myOrderPage.searchOrder('Order Id', '2211144WTUCASA999');
    // Validate tooltip description for order that has status rejected_awb_input
    await myOrderPage.validateTooltipDescription('REJECTED_AWB_INPUT');
});

test.skip('Validate Tiktok 3 products and 5 variants, order card status and courier on completed status  ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577473350973163803'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition', product2:'Case Android Smartphone BBB Condition', product3:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 1.500', total:'x2'};
    const variant2 = {name:'Hitam', sku:'CASE-BBB-HITAM', price:'Rp 2.850', total:'x1'};
    const variant3 = {name:'Merah', sku:'CAS-M-50868', price:'Rp 1.900', total:'x2'};
    const variant4 = {name:'Hitam', sku:'CASE-AAA-HITAM-111', price:'Rp 3.600', total:'x2'};
    const variant5 = {name:'Merah', sku:'CAS-M-85180', price:'Rp 3.000', total:'x2'};
    const delivery = {provider:'J&T Express'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', '577473350973163803');
    // Select tab Semua
    await myOrderPage.selectSpesificTab('Semua')
    // Validate status after apply single status filter in the order list
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Selesai');
    // Validate status after apply single status filter in the order list
    await myOrderPage.validateDeliveryProviderFilterInTheOrderList('J&T Express');
    // Select tab Selesai
    await myOrderPage.selectSpesificTab('Selesai')
    // Validate status after apply single status filter in the order list
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Selesai');
    // Validate status after apply single status filter in the order list
    await myOrderPage.validateDeliveryProviderFilterInTheOrderList(delivery.provider);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1, product.product2, product.product3);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3, variant4, variant5);

});

test.skip('Validate Tiktok filter function on order card ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    // Choose single filter by status
    await myOrderPage.chooseStatusFilter('Order Selesai');
    // Apply filter
    await myOrderPage.applyFilter();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', '577473350973163803');
    // Validate status after apply single status filter in the order list
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Selesai');
    // Validate status after apply single status filter in the order list
    await myOrderPage.validateDeliveryProviderFilterInTheOrderList('J&T Express');
});

test.skip('Validate Tiktok order detail for 1 product 1 variant ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577473350973163803'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 1.500', total:'x2'};
    const delivery = {provider:'J&T Express'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', '577473350973163803');
    // Validate status after apply single status filter in the order list
    await myOrderPage.verifyOrderListOnlyParticularStatus('Order Selesai');
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, variant1.price, variant1);
});

test.skip('Validate Tiktok order cancel maximum reason ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    const tiktok_order_id = ''
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product = {product1:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {provider:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Click cancel button
    await myOrderPage.clickCancelButton();
    // Validate cancel pop up
    await myOrderPage.validateDefaultCancelOptionPopup(tiktok_order_id);
    // Validate maximum cancel reason
    await myOrderPage.verifyMaximumLengthCancelReason();
});

test.skip('Validate Tiktok order cancel able to batalkan order ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    const tiktok_order_id = ''
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product = {product1:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {provider:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Click cancel button
    await myOrderPage.clickCancelButton();
    // Validate cancel pop up
    await myOrderPage.validateDefaultCancelOptionPopup(tiktok_order_id);
    // Validate order cancel able to batalkan order
    await myOrderPage.validateEnableToCancelOrderDueToEmptyStock();
});

test.skip('Validate Tiktok order Atur Pengiriman ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=> {
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    const tiktok_order_id = ''
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product = {product1:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {provider:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate status order is on Sudah Dibayar
    await myOrderPage.verifyOrderListOnlyParticularStatus('Sudah Dibayar');
    // Validate Atur Pengiriman
    await myOrderPage.validateAturPengirimanButton(true);
});

test.skip('Validate tiktok order detail on semua tab ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tiktok_order_id = ''
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product1 = {name:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {provider:'', fee: ''}
    const price = {paid:'', order:''}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1);
});

test.skip('Validate tiktok order detail on waiting payment with voucher and buyer note ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tiktok_order_id = ''
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product1 = {name:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const variant2 = {name:'', sku:'', price:'', total:''};
    const variantDetail1 = {name:'', sku:'', price:'', total:''};
    const variantDetail2 = {name:'', sku:'', price:'', total:''};
    const delivery = {courier:''};
    const price = {paid:'', order:''};
    const voucher = {name:'', amount:''};
    const buyer_notes = 'catatan pembeli';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2);
    // Validate Order Baru - Menunggu Pembayaran
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Menunggu Pembayaran');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1, variant2);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1);
    await myOrderPage.validateDataOrderVoucher(voucher);
    await myOrderPage.validateDataOrderBuyerNotes(buyer_notes);
});

test.skip('Validate tiktok order detail on paid without voucher and without buyer note ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tiktok_order_id = '';
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product1 = {name:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {courier: ''};
    const price = {paid:'', order:''};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Melaka Market order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Baru - Menunggu Pembayaran tab
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1);
});

test.skip('Validate tiktok order detail on dikirim tab ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tiktok_order_id = ''
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'Dummy Order'};
    const product1 = {name:''};
    const variant1 = {name:'', sku:'', price:'', total:''};
    const delivery = {provider:'', fee: ''}
    const price = {paid:'', order:''}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Dikirim
    await myOrderPage.selectSpesificTab('Dikirim');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate can open seller center
    await myOrderPage.openSellerCentreFromOrderCard(marketplace_data.marketplace_name);
    // Validate functionality of print shipping is enabled
    await myOrderPage.validatePrintShippingLabelEnable()
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1);
});

test.skip('Validate tiktok order detail on dibatalkan tab ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577497960360085647'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition', product2:'Case Android Smartphone BBB Condition', product3:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 1.500', total:'x2'};
    const variant2 = {name:'Hitam', sku:'CASE-BBB-HITAM', price:'Rp 2.850', total:'x1'};
    const variant3 = {name:'Merah', sku:'CAS-M-50868', price:'Rp 1.900', total:'x2'};
    const variant4 = {name:'Hitam', sku:'CASE-AAA-HITAM-111', price:'Rp 3.600', total:'x2'};
    const variant5 = {name:'Merah', sku:'CAS-M-85180', price:'Rp 3.000', total:'x2'};
    const delivery = {provider:'J&T Express'};
    const price = {paid:'Rp 29.226', order:'Rp 19.850'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Dikirim
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificChildTab('Dibatalkan');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product.product1, product.product2, product.product3);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3, variant4, variant5);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1, variant2, variant3, variant4, variant5);
});

test.skip('Validate tiktok order detail on bermasalah tab ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577494250444327295'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Case Android Smartphone AAA Condition', sku:'CAS-M-85180', price:'Rp 100', total:'x1'};
    const delivery = {provider:'J&T Express'};
    const price = {paid:'Rp 100', order:'Rp 100'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Dikirim
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificChildTab('Bermasalah');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate can open seller center
    await myOrderPage.openSellerCentreFromOrderCard(marketplace_data.marketplace_name);
    // Validate order card that have 1 product and 2 variants
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Click order detail from order list
    await myOrderPage.clickOrderDetail();
    // Validate data order in the order detail
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1);
});

test.skip('Validate Tiktok order history from waiting payment until completed ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577473350973163803'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition', product2:'Case Android Smartphone BBB Condition', product3:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 1.500', total:'x2'};
    const variant2 = {name:'Hitam', sku:'CASE-BBB-HITAM', price:'Rp 2.850', total:'x1'};
    const variant3 = {name:'Merah', sku:'CAS-M-50868', price:'Rp 1.900', total:'x2'};
    const variant4 = {name:'Hitam', sku:'CASE-AAA-HITAM-111', price:'Rp 3.600', total:'x2'};
    const variant5 = {name:'Merah', sku:'CAS-M-85180', price:'Rp 3.000', total:'x2'};
    const delivery = {provider:'J&T Express', fee:'Rp 9.376'};
    const price = {paid:'Rp 29.226', order:'Rp 19.850'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 3 product and 5 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1, product.product2, product.product3);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3, variant4, variant5);
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 3 product and 5 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1, product.product2, product.product3);
    await myOrderPage.verifyProductVariantData(variant1, variant2, variant3, variant4, variant5);
    // Validate order detail card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1, variant2, variant3, variant4, variant5);
});

test.skip('Validate Tiktok order history from waiting payment until shipping dispute ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577494250444327295'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Case Android Smartphone AAA Condition Merah', sku:'CAS-M-85180', price:'Rp 100', total:'x1'};
    const delivery = {provider:'J&T Express', fee:'Gratis'};
    const price = {paid:'Rp 100', order:'Rp 100'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificTab('Bermasalah');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate order detail card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateDataOrderDetail(tiktok_order_id, marketplace_data, delivery, price, variant1);
});

test.skip('Validate Tiktok submit drop off shipping ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577508974261078159'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 2.670', total:'x2'};
    const delivery = {provider:'J&T Express'};
    const price = {paid:'Rp 12.046', order:'Rp 2.670'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificTab('Belum Diproses');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Process submit shipping drop off
    await myOrderPage.clickAturPengirimanButton();
    await myOrderPage.selectAturPengiriman('drop off');
    await myOrderPage.validateAturPengirimanButton(true);
    await myOrderPage.clickAturPengirimanSimpanOrBatalkan(true);
});

test.skip('Validate Tiktok submit pick up shipping ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577508974261078159'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 2.670', total:'x2'};
    const delivery = {provider:'J&T Express'};
    const price = {paid:'Rp 12.046', order:'Rp 2.670'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search Tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificTab('Belum Diproses');
    await myOrderPage.searchOrder('Order Id', tiktok_order_id);
    // Validate order card that have 1 product and 1 variant
    await myOrderPage.verifyProductName(marketplace_data, product.product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Process submit shipping drop off
    await myOrderPage.clickAturPengirimanButton();
    await myOrderPage.selectAturPengiriman('pick up');
    await myOrderPage.validateAturPengirimanButton(false);
    await myOrderPage.selectAturPengirimanPickupDate('1');
    await myOrderPage.validateAturPengirimanButton(false);
    await myOrderPage.selectAturPengirimanPickupTime('1');
    await myOrderPage.validateAturPengirimanButton(true);
    await myOrderPage.clickAturPengirimanSimpanOrBatalkan(true);
});

test.skip('Validate Tiktok bulk shipping drop off ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const tiktok_order_id1 = '577634117583997211';
    const marketplace_data1 = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product1 = {name:'Case Android Smartphone DDD Condition'};
    const variant1 = {name:'Case Android Smartphone DDD Condition', sku:'100', price:'Rp 693', total:'x1'};
    const delivery1 = {provider:'J&T Express'};
    const price1 = {paid:'Rp 10.069', order:'Rp 693'}

    const tiktok_order_id2 = '577633807247182207';
    const marketplace_data2 = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product2 = {name:'Case Android Smartphone DDD Condition'};
    const variant2 = {name:'Case Android Smartphone DDD Condition', sku:'100', price:'Rp 693', total:'x1'};
    const delivery2 = {provider:'J&T Express'};
    const price2 = {paid:'Rp 10.069', order:'Rp 693'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    await myOrderPage.applyFilter();
    // Validate only available for bulk drop off
    await myOrderPage.selectCheckboxOrderCard(2);
    await myOrderPage.selectBulkFloatingAction('dropoff');
    await myOrderPage.validateBulkFloatingActionStatus('dropoff', 'Atur Pengiriman Dropoff (2)');
    await myOrderPage.selectBulkFloatingAction('dropoff');
    await myOrderPage.validatePopupAturPengirimanDropoffDoubleOrder(tiktok_order_id1, tiktok_order_id2, marketplace_data1.store_name, marketplace_data2.store_name,
        product1.name, product2.name, variant1.name, variant2.name, variant1.sku, variant2.sku, 'Drop off', 'Drop off');
});

test.skip('Tiktok still progress sync order then removing connection ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const tiktok = {name:'TikTok Shop', shop_name:'hypetest50', connection_state:'connected'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click order sync button
    await myOrderPage.clickOrderSyncButton();
    // Access to marketplace connection page
    await homePage.clickKoneksiTokoOnlineMenu();
    // Delete tiktok connection, if it still connected then close x icon, batalkan or arahkan ke tiktop shop seller center
    await mpConnectionPage.connectionDeletionTiktokConnected(tiktok, 'Close X Icon');
    await mpConnectionPage.connectionDeletionTiktokConnected(tiktok, 'Batalkan');
    await mpConnectionPage.connectionDeletionTiktokConnected(tiktok, 'Arahkan Ke TikTok Shop Seller Center');
});

test.skip('Validate order history until completed status ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577473350973163803'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone CCC Condition', product2:'Case Android Smartphone BBB Condition', product3:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 1.500', total:'x2'};
    const variant2 = {name:'Hitam', sku:'CASE-BBB-HITAM', price:'Rp 2.850', total:'x1'};
    const variant3 = {name:'Merah', sku:'CAS-M-50868', price:'Rp 1.900', total:'x2'};
    const variant4 = {name:'Hitam', sku:'CASE-AAA-HITAM-111', price:'Rp 3.600', total:'x2'};
    const variant5 = {name:'Merah', sku:'CAS-M-85180', price:'Rp 3.000', total:'x2'};
    const delivery = {provider:'J&T Express'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.searchOrder('No. Order', tiktok_order_id);
    await myOrderPage.searchOrder('No. Order', tiktok_order_id);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderHistory('Menunggu Pembayaran');
    await myOrderPage.validateSpecificOrderHistory('Sudah Dibayar');
    await myOrderPage.validateSpecificOrderHistory('Menunggu Dikirim');
    await myOrderPage.validateSpecificOrderHistory('Dikirim');
    await myOrderPage.validateSpecificOrderHistory('Order Sampai');
    await myOrderPage.validateSpecificOrderHistory('Order Selesai');
});

test.skip('Validate order history until cancelled status ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    const tiktok_order_id = '577527130557942703'
    const marketplace_data = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product = {product1:'Case Android Smartphone AAA Condition'};
    const variant1 = {name:'Hitam', sku:'CASE-AAA-HITAM-111', price:'Rp 3.564', total:'x1'};
    const delivery = {provider:'J&T Express', fee: 'Gratis'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificChildTab('Dibatalkan');
    await myOrderPage.searchOrder('No. Order', tiktok_order_id);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderHistory('Menunggu Pembayaran');
    await myOrderPage.validateSpecificOrderHistory('Sudah Dibayar');
    await myOrderPage.validateSpecificOrderHistory('Menunggu Dikirim');
    await myOrderPage.validateSpecificOrderHistory('Butuh Resolusi');
    await myOrderPage.validateSpecificOrderHistory('Order Selesai');
    await myOrderPage.validateSpecificOrderHistory('Batal');
});

test.skip('Validate order history until shipping dispute status ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=> {
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const tiktok_order_id = '577494250444327295'
    const marketplace_data = {marketplace_name: 'Tiktok', store_name: 'hypetest50'};
    const product = {product1: 'Case Android Smartphone AAA Condition'};
    const variant1 = {name: 'Merah', sku: 'CAS-M-85180', price: 'Rp 100', total: 'x1'};
    const delivery = {provider: 'J&T Express', fee: 'Gratis'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Batal');
    await myOrderPage.selectSpesificChildTab('Bermasalah');
    await myOrderPage.searchOrder('No. Order', tiktok_order_id);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderHistory('Menunggu Pembayaran');
    await myOrderPage.validateSpecificOrderHistory('Sudah Dibayar');
    await myOrderPage.validateSpecificOrderHistory('Menunggu Dikirim');
    await myOrderPage.validateSpecificOrderHistory('Butuh Resolusi');
});

test.skip('Receive order from tiktok and the delivery service available for 1 type only dropoff shipping bulk ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const tiktok_order_id1 = '577634117583997211';
    const marketplace_data1 = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product1 = {name:'Case Android Smartphone DDD Condition'};
    const variant = {name:'Case Android Smartphone DDD Condition', sku:'100', price:'Rp 693', total:'x1'};
    const delivery1 = {provider:'J&T Express'};
    const price1 = {paid:'Rp 10.069', order:'Rp 693'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    await myOrderPage.applyFilter();
    await myOrderPage.searchOrder('No. Order', tiktok_order_id1);
    await myOrderPage.verifyProductName(marketplace_data1, product1);
    await myOrderPage.verifyProductVariantData(variant);
    // Validate only available for bulk drop off
    await myOrderPage.selectCheckboxOrderCard(1);
    await myOrderPage.selectBulkFloatingAction('dropoff');
    await myOrderPage.validateBulkFloatingActionStatus('dropoff', 'Atur Pengiriman Dropoff (1)');
    await myOrderPage.selectBulkFloatingAction('dropoff');
    await myOrderPage.validatePopupAturPengirimanDropoffSingleOrder(tiktok_order_id1, marketplace_data1.store_name, product1.name, variant.name, variant.sku, 'Drop off')
});

test.skip('Receive order from Tiktok and the delivery service available for 1 type only pickup shipping ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const tiktok_order_id1 = '577508974261078159';
    const marketplace_data1 = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product1 = {product1:'Case Android Smartphone CCC Condition'};
    const variant1 = {name:'Case Android Smartphone CCC Condition', sku:'CAS-C-16962', price:'Rp 2.670', total:'x2'};
    const delivery1 = {provider:'J&T Express'};
    const price1 = {paid:'Rp 12.046', order:'Rp 2.670'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    await myOrderPage.searchOrder('No. Order', tiktok_order_id1);
    await myOrderPage.verifyProductName(marketplace_data1, product1);
    await myOrderPage.verifyProductVariantData(variant1);
    // Validate only available for bulk drop off
    await myOrderPage.selectCheckboxOrderCard(1);
    await myOrderPage.selectBulkFloatingAction('dropoff');
    await myOrderPage.validateBulkFloatingActionStatus('dropoff', 'Atur Pengiriman Pickup (1)');
});

test.skip('User failed select all order from tiktok for bulk shipping when click Atur Pengiriman Dropoff ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const marketplace_data_tiktok = {marketplace_name: 'Tiktok', store_name: 'hypetest50'};

    const tiktok_order_id1 = '577556168643676543';
    const product_tiktok1 = {product: 'Case Android Smartphone DDD Condition'};
    const variant_tiktok1 = {name: 'Case Android Smartphone DDD Condition', sku: '', price: 'Rp 100', total: 'x1'};
    const delivery_tiktok1 = {provider: 'J&T Express', fee: ' 9.376'};

    const tiktok_order_id2 = '';
    const product_tiktok2 = {product: 'Case Android Smartphone DDD Condition'};
    const variant_tiktok2 = {name: 'Case Android Smartphone DDD Condition', sku: '', price: 'Rp 100', total: 'x1'};
    const delivery_tiktok2 = {provider: 'J&T Express', fee: ' 9.376'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Shopee','Tiktok');
    await myOrderPage.verifyProductName(marketplace_data_tiktok, product_tiktok1);
    await myOrderPage.verifyProductVariantData(variant_tiktok1);
    await myOrderPage.verifyProductName(marketplace_data_tiktok, product_tiktok2);
    await myOrderPage.verifyProductVariantData(variant_tiktok2);
    // Process bulk shipping pickup
    await myOrderPage.selectCheckboxOrderCard(1);
    await myOrderPage.selectCheckboxOrderCard(2);
    await myOrderPage.selectBulkFloatingAction('dropoff');
    // Validate bulk shipping pickup failed
    await myOrderPage.validateBulkShippingSuccess('Maaf, 2 Order gagal diproses. Kami sedang mensinkronisasi. Coba lagi nanti ya.');
});

test.skip('User select all order from shopee & tiktok that available to set pickup courier and do set pickup order bulky ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const tiktok_order_id = '577556168643676543';
    const marketplace_data_tiktok = {marketplace_name: 'Tiktok', store_name: 'hypetest50'};
    const product_tiktok = {product: 'Case Android Smartphone DDD Condition'};
    const variant_tiktok = {name: 'Case Android Smartphone DDD Condition', sku: '', price: 'Rp 100', total: 'x1'};
    const delivery_tiktok = {provider: 'J&T Express', fee: ' 9.376'};

    const shopee_order_id = '230707CGRSXNKH';
    const marketplace_data_shopee = {marketplace_name: 'Shopee', store_name: 'Adii Shope'};
    const product_shopee = {product: 'Jam weker'};
    const variant_shopee = {name: 'Jam weker', sku: 'JW-01-WEKER-HITAM-BATRE-ABC', price: 'Rp 3.000', total: 'x1'};
    const delivery_shopee = {provider: 'Anteraja Economy', fee: ' 9.376'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Shopee','Tiktok');
    await myOrderPage.verifyProductName(marketplace_data_shopee, product_shopee);
    await myOrderPage.verifyProductVariantData(variant_shopee);
    await myOrderPage.verifyProductName(marketplace_data_tiktok, product_tiktok);
    await myOrderPage.verifyProductVariantData(variant_tiktok);
    // Process bulk shipping pickup
    await myOrderPage.selectCheckboxOrderCard(1);
    await myOrderPage.selectCheckboxOrderCard(2);
    await myOrderPage.selectBulkFloatingAction('pickup');
    await myOrderPage.validateBulkPickupDoubleOrderPopup(delivery_tiktok.provider, delivery_shopee.provider, marketplace_data_tiktok.marketplace_name, marketplace_data_shopee.marketplace_name,
        tiktok_order_id, shopee_order_id, product_tiktok, product_shopee, variant_tiktok, variant_shopee, variant_tiktok.sku, variant_shopee.sku);
    await myOrderPage.validatePickupConfirmBackEnabled();
    await myOrderPage.clickAturPengirimanPickupButton('Konfirmasi');
    // Validate bulk shipping pickup success
    await myOrderPage.validateBulkShippingSuccess('Pengaturan pick up 2 dari 2 order berhasil, order telah masuk ke menu Dikirim!');
});

test.skip('User select order from tiktok that available to set pickup courier and do set pickup order bulky ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const tiktok_order_id1 = '577634117583997211';
    const marketplace_data1 = {marketplace_name:'Tiktok', store_name:'hypetest50'};
    const product1 = {name:'Case Android Smartphone DDD Condition'};
    const variant = {name:'Case Android Smartphone DDD Condition', sku:'100', price:'Rp 693', total:'x1'};
    const delivery1 = {provider:'J&T Express'};
    const price1 = {paid:'Rp 10.069', order:'Rp 693'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Tiktok');
    await myOrderPage.applyFilter();
    await myOrderPage.searchOrder('No. Order', tiktok_order_id1);
    await myOrderPage.verifyProductName(marketplace_data1, product1);
    await myOrderPage.verifyProductVariantData(variant);
    // Validate only available for bulk drop off
    await myOrderPage.selectCheckboxOrderCard(1);
    await myOrderPage.validateBulkFloatingActionStatus('pickup', 'Atur Pengiriman Pickup (1)');
    await myOrderPage.selectBulkFloatingAction('pickup');
    await myOrderPage.validateBulkPickupSingleOrderPopup(delivery1.provider, marketplace_data1.marketplace_name,
        tiktok_order_id1, product1.name, variant.name, variant.sku);
    await myOrderPage.validatePickupConfirmBackEnabled();
    // await myOrderPage.clickAturPengirimanPickupButton('Konfirmasi');
    // Validate bulk shipping pickup success
    // await myOrderPage.validateBulkShippingSuccess('Pengaturan pick up 1 dari 1 order berhasil, order telah masuk ke menu Dikirim!');
});

test.skip('User failed select all order from tiktok for bulk shipping when click Atur Pengiriman Pickup ( tags: @melaka-my-order @melaka-my-order-tiktok )', async ({page})=>
{
    const account = {
        email: process.env[env + '_SAAS_DASHBOARD_PROMOTION_EMAIL'],
        password: process.env[env + '_SAAS_DASHBOARD_PROMOTION_PASSWORD']
    }

    const marketplace_data_tiktok = {marketplace_name: 'Tiktok', store_name: 'hypetest50'};

    const tiktok_order_id1 = '577556168643676543';
    const product_tiktok1 = {product: 'Case Android Smartphone DDD Condition'};
    const variant_tiktok1 = {name: 'Case Android Smartphone DDD Condition', sku: '', price: 'Rp 100', total: 'x1'};
    const delivery_tiktok1 = {provider: 'J&T Express', fee: ' 9.376'};

    const tiktok_order_id2 = '';
    const product_tiktok2 = {product: 'Case Android Smartphone DDD Condition'};
    const variant_tiktok2 = {name: 'Case Android Smartphone DDD Condition', sku: '', price: 'Rp 100', total: 'x1'};
    const delivery_tiktok2 = {provider: 'J&T Express', fee: ' 9.376'};

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate Order Selesai
    await myOrderPage.selectSpesificTab('Order Baru');
    await myOrderPage.selectSpesificChildTab('Belum Diproses');
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Choose single filter by marketplace
    await myOrderPage.chooseOnlineShopFilter('Shopee','Tiktok');
    await myOrderPage.verifyProductName(marketplace_data_tiktok, product_tiktok1);
    await myOrderPage.verifyProductVariantData(variant_tiktok1);
    await myOrderPage.verifyProductName(marketplace_data_tiktok, product_tiktok2);
    await myOrderPage.verifyProductVariantData(variant_tiktok2);
    // Process bulk shipping pickup
    await myOrderPage.selectCheckboxOrderCard(1);
    await myOrderPage.selectCheckboxOrderCard(2);
    await myOrderPage.selectBulkFloatingAction('pickup');
    // Validate bulk shipping pickup failed
    await myOrderPage.validateBulkShippingSuccess('Maaf, 2 Order gagal diproses. Kami sedang mensinkronisasi. Coba lagi nanti ya.');
});

//Skeleton for order improvment
test('User hover shop name and latest sync and validate the tooltip description ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const tokopedia_order_id = 'INV/20230221/MPL/3061809082'
    const tokopedia_shop_name = 'Dummy Order'
    const tokopedia_latest_sync_date = 'Sinkronisasi Terakhir 21 Feb 2023 13.28 WIB'
    const shopee_order_id = '230223R0GD0QN4999'
    const shopee_shop_name = 'Dummy Order'
    const shopee_latest_sync_date = 'Sinkronisasi Terakhir 7 Mar 2023 21.10 WIB'
    const tiktok_order_id = '576985968839723291999'
    const tiktok_shop_name = 'Hypetest171'
    const tiktok_latest_sync_date = 'Sinkronisasi Terakhir 5 Jul 2023 17.24 WIB'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search tokopedia order
    await myOrderPage.searchOrder('No. Order', tokopedia_order_id);
    // Hover tokopedia marketplace logo and validate tooltip description
    await myOrderPage.hoverMarketplaceLogoAndValidateTooltipDescription(tokopedia_shop_name);
    // Hover tokopedia marketplace single sync icone and validate tooltip description
    await myOrderPage.hoverSingleSycnIconAndValidateTooltipDescription(tokopedia_latest_sync_date);
    // Search shopee order
    await myOrderPage.searchOrder('No. Order', shopee_order_id);
    // Hover shopee marketplace logo and validate tooltip description
    await myOrderPage.hoverMarketplaceLogoAndValidateTooltipDescription(shopee_shop_name);
    // Hover shopee marketplace single sync icone and validate tooltip description
    await myOrderPage.hoverSingleSycnIconAndValidateTooltipDescription(shopee_latest_sync_date);
    // Search tiktok order
    await myOrderPage.searchOrder('No. Order', tiktok_order_id);
    // Hover tiktok marketplace logo and validate tooltip description
    await myOrderPage.hoverMarketplaceLogoAndValidateTooltipDescription(tiktok_shop_name);
    // Hover tiktok marketplace single sync icone and validate tooltip description
    await myOrderPage.hoverSingleSycnIconAndValidateTooltipDescription(tiktok_latest_sync_date);
});

test('Validate there is two part for need to process metrics ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate there is no order in the list
    await myOrderPage.validateThereIsTwoSectionForNeedToProcessMetrics();
});

test('Validate system will open spesific tab after click metrics ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate system will open spesific tab after click metrics
    await myOrderPage.validatSystemWillOpenSpesificTabAfterClickMetrics('Butuh Diproses');
    await myOrderPage.validatSystemWillOpenSpesificTabAfterClickMetrics('Menunggu Dikirim');
    await myOrderPage.validatSystemWillOpenSpesificTabAfterClickMetrics('Butuh Resolusi');
});

test('Validate total new order for will decrease when user remove one of shopee account from multiple shopee account ( tags: @melaka-usability-order-improvement)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const old_total_metrics = {new_order:'10', near_expiring:'2', waiting_shipment_pickup:'4', waiting_shipment_dropoff:'5', need_resolution:'2'};
    const new_total_metrics = {new_order:'9', near_expiring:'1', waiting_shipment_pickup:'1', waiting_shipment_dropoff:'2', need_resolution:'1'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate total metrics before user remove connection
    await myOrderPage.validateTotalMetrics(old_total_metrics);
    // Remove one of shopee account from melaka
        // TODO REMOVE CONNECTION USING API
    // Click logout button from avatar
    await homePage.clickKeluarMenu();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate total metrics after user remove connection
    await myOrderPage.validateTotalMetrics(new_total_metrics);
    // reconnect one of shopee account to melaka
        // TODO ADD CONNECTION USING API
    // Click logout button from avatar
    await homePage.clickKeluarMenu();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate total metrics after user re-connect connection
    await myOrderPage.validateTotalMetrics(old_total_metrics);
});

test('Validate total new order will no changes when one of status shopee accouny from multiple shopee account is expired ( tags: @melaka-usability-order-improvement)', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const total_metrics = {new_order:'10', near_expiring:'2', waiting_shipment_pickup:'4', waiting_shipment_dropoff:'5', need_resolution:'2'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate total metrics before one of shopee status account is expired
    await myOrderPage.validateTotalMetrics(total_metrics);
    // Make one of shopee account status is expired
        // TODO MAKE STATUS MARKETPLACE BECOME EXPIRED
    // Click logout button from avatar
    await homePage.clickKeluarMenu();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate total metrics after one of shopee status account is expired
    await myOrderPage.validateTotalMetrics(total_metrics);
    // reconnect one of shopee account to melaka
        // TODO ADD CONNECTION USING API
});

test('Validate last stock label will shown for spesific status from shopee order ( tags: @melaka-usability-order-improvement )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const data_order_shopee_created = '12636636363'
    const data_order_shopee_waiting_payment_buyer = '126366363556'
    const data_order_shopee_waiting_payment_3pp = '126366363522'
    const data_order_shopee_waiting_3pl = '1263663333522'
    const data_order_shopee_paid = '12636633763366'
    const data_order_shopee_accepted = '126366333366'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search shopee order that has status created based on order id
    await myOrderPage.searchOrder('Order Id', data_order_shopee_created);
    // Validate last stock label shown on order card that has single product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShownShown(1);
    // Search shopee order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_shopee_waiting_payment_buyer);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1, 2);
    // Search shopee order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_shopee_waiting_payment_3pp);
    // Validate last stock label shown on order card that has single product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    // Search shopee order that has status waiting 3pl based on order id
    await myOrderPage.searchOrder('Order Id', data_order_shopee_waiting_3pl);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    await myOrderPage.validateLastStocklabelOnOrdercardNotShown(2);
    // Search shopee order that has status paid based on order id
    await myOrderPage.searchOrder('Order Id', data_order_shopee_paid);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1,2);
    // Search shopee order that has status accepted based on order id
    await myOrderPage.searchOrder('Order Id', data_order_shopee_accepted);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(2);
    await myOrderPage.validateLastStocklabelOnOrdercardNotShown(1);
});

test('Validate last stock label will shown for spesific status from tokopedia order ( tags: @melaka-usability-order-improvement )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const data_order_tokopedia_created = '12636636363'
    const data_order_tokopedia_waiting_payment_buyer = '126366363556'
    const data_order_tokopedia_waiting_payment_3pp = '126366363522'
    const data_order_tokopedia_waiting_3pl = '1263663333522'
    const data_order_tokopedia_paid = '12636633763366'
    const data_order_tokopedia_accepted = '126366333366'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search tokopedia order that has status created based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tokopedia_created);
    // Validate last stock label shown on order card that has single product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShownShown(1);
    // Search tokopedia order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tokopedia_waiting_payment_buyer);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1, 2);
    // Search tokopedia order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tokopedia_waiting_payment_3pp);
    // Validate last stock label shown on order card that has single product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    // Search tokopedia order that has status waiting 3pl based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tokopedia_waiting_3pl);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    await myOrderPage.validateLastStocklabelOnOrdercardNotShown(2);
    // Search tokopedia order that has status paid based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tokopedia_paid);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1,2);
    // Search tokopedia order that has status accepted based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tokopedia_accepted);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(2);
    await myOrderPage.validateLastStocklabelOnOrdercardNotShown(1);
});

test('Validate last stock label will shown for spesific status from tiktok order ( @melaka-usability-order-improvement )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const data_order_tiktok_created = '12636636363'
    const data_order_tiktok_waiting_payment_buyer = '126366363556'
    const data_order_tiktok_waiting_payment_3pp = '126366363522'
    const data_order_tiktok_waiting_3pl = '1263663333522'
    const data_order_tiktok_paid = '12636633763366'
    const data_order_tiktok_accepted = '126366333366'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search tiktok order that has status created based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_created);
    // Validate last stock label shown on order card that has single product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    // Search tiktok order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_waiting_payment_buyer);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1, 2);
    // Search tiktok order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_waiting_payment_3pp);
    // Validate last stock label shown on order card that has single product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    // Search tiktok order that has status waiting 3pl based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_waiting_3pl);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1);
    await myOrderPage.validateLastStocklabelOnOrdercardNotShown(2);
    // Search tiktok order that has status paid based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_paid);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(1,2);
    // Search tiktok order that has status accepted based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_accepted);
    // Validate last stock label shown on order card that has multiple product no variant and product stock is 0
    await myOrderPage.validateLastStocklabelOnOrdercardShown(2);
    await myOrderPage.validateLastStocklabelOnOrdercardNotShown(1);
});

test('Validate shopee and tiktok shop logo and shop name on filter dropdown list when user connect to multiple account ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Validate shopee shop name shown on dropdown list
    await myOrderPage.validateMultipleShopAccountFilterList('Shopee', 'Hype 11');
    // Validate tiktok shop name shown on dropdown list
    await myOrderPage.validateMultipleShopAccountFilterList('Tiktok', 'Hype 19', 'hyperonica');
});

test('Validate tokopedia and melaka catalog shop logo and shop name on filter dropdown list when user connect to multiple account ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Validate tokopedia shop name shown on dropdown list
    await myOrderPage.validateMultipleShopAccountFilterList('Tokopedia', 'SellerAPI-SaaS Staging');
    // Validate melaka catalog shop name shown on dropdown list
    await myOrderPage.validateMultipleShopAccountFilterList('Melaka Katalog', 'Akun A');
});

test('Validate result filter after user select shopee shop and submit the filter ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const shopee_shop_name_data = {marketplace:'Shopee', shop_name:'Hype 11'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Filter spesific shop name
    await myOrderPage.filterSpesificShopName(shopee_shop_name_data.marketplace, shopee_shop_name_data.shop_name);
    // Validate result filter
    await myOrderPage.validateOrderResultAfterFilter(shopee_shop_name_data.shop_name);
});

test('Validate result filter after user select tokopedia shop and submit the filter ( tags: @melaka-usability-order-improvement @melaka-regression-serial @smoke-test-melaka-my-order-list-parallel-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const tokopedia_shop_name_data = {marketplace:'Tokopedia', shop_name:'SellerAPI-SaaS Staging'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Filter spesific shop name
    await myOrderPage.filterSpesificShopName(tokopedia_shop_name_data.marketplace, tokopedia_shop_name_data.shop_name);
    // Validate result filter
    await myOrderPage.validateOrderResultAfterFilter(tokopedia_shop_name_data.shop_name);
});

test('Validate result filter after user select tiktok shop and submit the filter ( tags: @my-order  )', async ({page})=>
/* Exclude this from nighly and smoke test due to there is no order from tiktok */
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const tiktok_shop_name_data = {marketplace:'Tiktok', shop_name:'Hype 19'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click filter icon
    await myOrderPage.clickFilterIcon();
    // Filter spesific shop name
    await myOrderPage.filterSpesificShopName(tiktok_shop_name_data.marketplace, tiktok_shop_name_data.shop_name);
    // Validate result filter
    await myOrderPage.validateOrderResultAfterFilter(tiktok_shop_name_data.shop_name);
});

test('Validate order status and description history order ( tags: @melaka-usability-order-improvement )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_A_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const shopee_pickup = '12123333';
    const shopee_dropoff = '12123333';
    const tokopedia_pickup = '23243535355';
    const tokopedia_dropoff = '23243535355';
    const tiktok_pickup = '23243535355';
    const tiktok_dropoff = '23243535355';


    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search shopee order based on order id
    await myOrderPage.searchOrder('Order Id', shopee_pickup);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderStatusAndDescriptionHistory('Menunggu Dikirim (pickup)');
    // Search shopee order based on order id
    await myOrderPage.searchOrder('Order Id', shopee_dropoff);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderStatusAndDescriptionHistory('Menunggu Dikirim (dropoff)');
    // Search tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tokopedia_pickup);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderStatusAndDescriptionHistory('Menunggu Dikirim (pickup)');
    // Search tokopedia order based on order id
    await myOrderPage.searchOrder('Order Id', tokopedia_dropoff);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderStatusAndDescriptionHistory('Menunggu Dikirim (dropoff)');
    // Search tiktok order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_pickup);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderStatusAndDescriptionHistory('Menunggu Dikirim (pickup)');
    // Search tiktok order based on order id
    await myOrderPage.searchOrder('Order Id', tiktok_dropoff);
    // Validate order history card
    await myOrderPage.clickOrderDetail();
    await myOrderPage.validateSpecificOrderStatusAndDescriptionHistory('Menunggu Dikirim (dropoff)');
});

test('Validate missing producty label will shown for spesific status from tiktok order ( @melaka-usability-order-improvement )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DUMMY_USERNAME'], password:process.env[env+'_SAAS_DUMMY_PASSWORD']}
    const data_order_tiktok_created = '12636636363'
    const data_order_tiktok_waiting_payment_buyer = '126366363556'
    const data_order_tiktok_waiting_payment_3pp = '126366363522'
    const data_order_tiktok_waiting_3pl = '1263663333522'
    const data_order_tiktok_paid = '12636633763366'
    const data_order_tiktok_accepted = '126366333366'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Validate default selecting is in "Semua" tab
    await myOrderPage.validateDefaultTab();
    // Search tiktok order that has status created based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_created);
    // Validate missing product label shown on order card that has single product no variant
    await myOrderPage.validateMissingProductlabelOnOrdercardShown(1);
    // Search tiktok order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_waiting_payment_buyer);
    // Validate missing product label shown on order card that has multiple product no variant
    await myOrderPage.validateMissingProductlabelOnOrdercardShown(1, 2);
    // Search tiktok order that has status waiting payment buyer based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_waiting_payment_3pp);
    // Validate missing product label shown on order card that has single product no variant
    await myOrderPage.validateMissingProductlabelOnOrdercardShown(1);
    // Search tiktok order that has status waiting 3pl based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_waiting_3pl);
    // Validate missing product label shown on order card that has multiple product no variant
    await myOrderPage.validateMissingProductlabelOnOrdercardShown(1);
    await myOrderPage.validateMissingProductlabelOnOrdercardNotShown(2);
    // Search tiktok order that has status paid based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_paid);
    // Validate missing product label shown on order card that has multiple product no variant
    await myOrderPage.validateMissingProductlabelOnOrdercardShown(1,2);
    // Search tiktok order that has status accepted based on order id
    await myOrderPage.searchOrder('Order Id', data_order_tiktok_accepted);
    // Validate missing product label shown on order card that has multiple product no variant
    await myOrderPage.validateMissingProductlabelOnOrdercardShown(2);
    await myOrderPage.validateMissingProductlabelOnOrdercardNotShown(1);
});

test('Validate snackbar will shown when user click manual sync from order page ( tags: @melaka-usability-order-improvement )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD']}
    const tiktok_shop_name_data = {marketplace:'Tiktok', shop_name:'hypetest50'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Click manual sync order button
    await myOrderPage.clickManualSyncOrderButton();
    // Validate snackbar shown after click manual sync order button
    await myOrderPage.validateSnackbarShownWhenStartSync();
    // Click manual sync order button
    await myOrderPage.clickManualSyncOrderButton();
    // Validate snackbar shown when sync process still running and user click manual sync order button
    await myOrderPage.validateSnackbarShownWhenProcessSyncStillRunning();
    // Validate notif message and finish time sync will shown on melaka notification inbox when sync process is finished
    await myOrderPage.validateNotifFinishSyncOnInbox();
});

test('Validate export order gudang io ( tags: @gudang-io-integration @nightly-integration-gudang-paralel @smoke-integration-gudang-paralel )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const template = 'gudangio';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Select Sent tab
    await myOrderPage.validateExportDataOrderGudang(template);
});

test('Validate export order with current filter ( tags: @gudang-io-integration @nightly-integration-gudang-paralel @smoke-integration-gudang-paralel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const template = 'gudangio';

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    await myOrderPage.selectSpesificTab('Dikirim');
    await myOrderPage.validateTotalOrderInSentTab();
});

test('Validate export order with current search not found ( tags: @gudang-io-integration @nightly-integration-gudang-paralel @smoke-integration-gudang-paralel)', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const template = 'gudangio';
    const order_not_found = '12332'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    await myOrderPage.searchbyOrderId(order_not_found);
    await myOrderPage.validateNoSearchResultFound();
    await myOrderPage.selectSpesificTab('Dikirim');
    await myOrderPage.validateTotalOrderInSentTab();
});

test('Validate export order gudang io and search no order( tags: @gudang-io-integration @nightly-integration-gudang-paralel @smoke-integration-gudang-paralel)', async ({page})=>
{
    const account = {email:'ordergudang01@sdet.com', password:'Testingdev123!'};
    const template = 'gudangio';
    const order_gudang = 'SHPDMY202401222'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    await myOrderPage.searchbyOrderId(order_gudang);
    // validate search order 
    await myOrderPage.validateSearchOrderGudang();
});