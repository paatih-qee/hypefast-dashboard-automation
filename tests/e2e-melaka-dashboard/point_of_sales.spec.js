const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {OrderAPI} = require('../../utils/api/api-marketing-promotion/order_list');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, apiContext3, login3, order
let saaSDashboard, loginPage, homePage, pointOfSalesProductListpage, registerPage, editProfilePage, mailtrapPage, myOrderPage, env

test.describe.configure({ mode: 'parallel' });

//semua test di fie ini bisa berjalan palarel
//menggunakan 2 user, user : _SAAS_POS_1_EMAIL dan _SAAS_POS_2_EMAIL
//bisa menjalankan di mobile dan di dekstop
//prodak yang di beli harus di tambahin stoknya manual
//cases OMS sampe komplit dan return
// g ada yang jalan di production
//tag : @e2e-pos-smoke-parallel (mobile) . @production-e2e-pos-smoke-parallel @dekstop-e2e-pos-smoke-parallel

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    registerPage = saaSDashboard.getRegisterPage();
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    mailtrapPage = saaSDashboard.getMailtrapPage();
    pointOfSalesProductListpage = saaSDashboard.getPointOfSalesProductListPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    env = process.env.ENV;
});

test('Validate default product list if there are product available ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // hanya cek empt state , ketika akun baru dan ga ada prodak, ga usah di jalanin di smoke
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
});

test('Validate total order price after user select product and add quantity ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
});

test('Validate product name on the product list if the product has no variant ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_name = 'Tong Kuning'
//ngecek prodak kalo ga ada varian, munculnya hanya 1 di list
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate product name on the product list if the product there is no variant
    await pointOfSalesProductListpage.validateProductNameIfThereIsNoVariantOnTheProductList(product_name);
});

test('Validate product name on the product list if the product has variant ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //ini kalo ada varian, tyampilan di listnya, ga perlu smoke
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const open_cashier_balance = '1000'
    const product = {product_name:'2010 radio', product_variant_name:'radio silver-mini'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate product name on the product list if the product there is no variant
    await pointOfSalesProductListpage.validateProductNameIfThereIsVariantOnTheProductList(product);
});

test('Validate empty product list state will shown when there is no product on master product ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // ini kalo ga ada prodak, ga usah ada otomesennya di smoke
    const account = {email:process.env[env+'_SAAS_DASHBOARD_NO_PRODUCT_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_NO_PRODUCT_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate empty product list state will shown when there is no product on master product
    await pointOfSalesProductListpage.validateEmptyStateNoProductList();
});

test('Validate preview and pay now button will be enable when user has added product quantity ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // ini cuma ngecek button bayar muncul, nanti ada yang wakilin, ga perlu smoke
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate empty product list state will shown when there is no product on master product
    await pointOfSalesProductListpage.validatePreviewAndPayButtonIsEnable(product_variant);
});

test('Validate preview popup cart order ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // harusnya udah muncul di e2e jadi ga usah ada otomesennya
    //nanti ada di e2e, ga usah di taro di smoke
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_3 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_4 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_5 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_6 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4, product_variant_5, product_variant_6);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewPopup(payment_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4, product_variant_5, product_variant_6);
});

test('Validate system will be redirected to the product list when user remove all product list using single delete from preview popup ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'3'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate system will be redirected to the product list when user remove all product list
    await pointOfSalesProductListpage.validateUserRemoveAllCartUsingSingleDelete();
});

test('Validate system will be redirected to the product list when user remove all product list using bulk delete from preview popup ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate system will be redirected to the product list when user remove all product list
    await pointOfSalesProductListpage.validateUserRemoveAllCartUsingBulkDelete();
});

test('Validate system will be redirected to the product list when user refresh preview popup ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}
// adcases kalo di refres lagi di page preview card popup, akan balik ke prodak list
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate system will be redirected to the product list when user refresh preview popup
    await pointOfSalesProductListpage.validateUserRefreshPreviewPopup();
});

test('Validate after user remove product total price order value decrease following changes of product list ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate after user remove product total price order value decrease following changes of product list
    await pointOfSalesProductListpage.validateTotalOrderPriceWillBeDecrease(product_variant_2);
    // Validate preview button is enable
    await pointOfSalesProductListpage.validateFooterPreviewPopup();
});

test('Validate if the input three char text of product name on the search field then search results will appear according to the contain that the user input ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const search_key = 'Ton'
// terkait search, untuk cek minimal input 3 karakter
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Search type some character
    await pointOfSalesProductListpage.searchProduct(search_key);
    // Validate if the input three char text of product name on the search field then search results will appear according to the contain that the user input
    await pointOfSalesProductListpage.validateSearchResult(search_key);
});

test('Validate if the input full sku number on the search field then search results will appear according to the contain that the user input ( tags: @e2e-pos-smoke-parallel @point-of-sales @nightly-point-of-sales-1 )', async ({page})=>
{
    //search base on SKU number
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const search_key_by_sku = 'SOF-H-34294'
    const product_name = 'Soft Case Handphone - Hitam Merah'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Search type some character
    await pointOfSalesProductListpage.searchProduct(search_key_by_sku);
    // Validate if the input full sku number on the search field then search results will appear according to the contain that the user input
    await pointOfSalesProductListpage.validateSearchBySKUResult(product_name);
});

test('Validate the total number of found product on hint is shown ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //ngcek total prodak yang di search ada brapa
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const search_key = 'Tong Kuning'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Search type some character
    await pointOfSalesProductListpage.searchProduct(search_key);
    // Validate the total number of found product on hint is shown
    await pointOfSalesProductListpage.validateTotalFoundProductNumber(search_key);
});

test('Validate filter empty state of product not found will shown ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const search_key_invalid_variant_name = 'Tnsdjhsdu'
    const search_key_invalid_product_name = 'xxxase3'
    const search_key_invalid_sku = '6523tx-2626'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate empty state of product not found will shown if user input invalid variant name
    await pointOfSalesProductListpage.searchProduct(search_key_invalid_variant_name);
    await pointOfSalesProductListpage.validateProductNotFoundState();
    // Validate empty state of product not found will shown if user input invalid product name
    await pointOfSalesProductListpage.searchProduct(search_key_invalid_product_name);
    await pointOfSalesProductListpage.validateProductNotFoundState();
    // Validate empty state of product not found will shown if user input invalid sku
    await pointOfSalesProductListpage.searchProduct(search_key_invalid_sku);
    await pointOfSalesProductListpage.validateProductNotFoundState();
});

test('Validate if the input full product name and variant on the search field then search results will appear according to the contain that the user input ( tags: @e2e-pos-smoke-parallel @point-of-sales @nightly-point-of-sales-1 )', async ({page})=>
{
    //pernah ada bug karena prodak tersebut ada variannya
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const search_key_by_product_name = 'Soft Case Handphone - Hitam Merah'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Search type some character
    await pointOfSalesProductListpage.searchProduct(search_key_by_product_name);
    // Validate if the input full product name and variant on the search field then search results will appear according to the contain that the user input
    await pointOfSalesProductListpage.validateSearchBySKUResult(search_key_by_product_name);
});

test('Search product that has no stock ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const open_cashier_balance = '1000'
    const search_key_by_product_name = 'Kupon Timezone'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Search type some character
    await pointOfSalesProductListpage.searchProduct(search_key_by_product_name);
    // Validate label no stock on product card list
    await pointOfSalesProductListpage.validatelabelNoStock(search_key_by_product_name);
});

test('[This test no longer valid due to this epic PORT-177] Unverified user cannot access the cashier menu and hit direct order url ( tags: )', async ({page})=>
{
    var new_user = {name:randomizer.RandomName(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}

    // Go to login page
    await loginPage.goToLoginPage();
    // Go to register page from login page
    test.slow();
    await loginPage.goToRegisterFromLoginPage();
    // Register using new data
    await registerPage.registerNewUserToSAASDashboard(await new_user);
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    //await homePage.checkFinancingBannerAndClose();
    // Unverified user hit direct order url
    await homePage.hitDirectMyOrderUrl();
    await homePage.seeUnverifiedPopupNotification();
    await homePage.checkNotificationReminder();
    await homePage.resendLinkVerificationFromUnverifiedPopupNotification();
    // Go to cashier page
    await homePage.goToCashierMenu();
    await homePage.seeUnverifiedPopupNotification();
});

test('Validate maximum character of notes ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Go to other info popup
    await pointOfSalesProductListpage.validateMaximumCharacterNotes();
});

test('Validate user can change payment method ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //ubah payment metode, ada bug pas pilih cash, trus pilih invoice, yang kecetak malah cash
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data_1 = {method:'Tunai', spesific_payment:'No Spesific'}
    const payment_data_2 = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Qris'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data_1, product_variant_1);
    // Choose cash payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data_1);
    // Choose other payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data_2);
});

test('Validate successfully created order using cash payment method and add new regular customer with notes ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //e2e test transaksi pake customer baru dan di add data customernya, pengeecekan sampe order detail, 
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using cash payment method and existing regular customer without notes ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //bikin transaksi pake data customer yang udah di simpan
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using cash payment method and general customer ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //bikin transaksi ga masukin data pelanggan
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using other payment method and add new regular customer without notes ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //intinya ekspektasinya ngetest notenya, tapi beda pilihan user, ini harusnya udah tercover di test lain
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08111111111', email:'sdet@hypefast.id', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Qris', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using other payment method and existing regular customer with notes ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using other payment method and general customer ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Dana', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('[Deprecated] Validate submit order button on payment page ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate submit order button on payment page
    await pointOfSalesProductListpage.validateSubmitOrderButton(payment_data.total_payment);
});

test('Validate total amount will be reset after user back from bayar page to order preview cart page and back to payment page ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // cuma ngetes dari page payment, field total ammount yang harus di bayar, trus klik back ke preview card, pas ke payment ini kereset jadi 0
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate total amount will be reset after user back from bayar page to order preview cart page and back to payment page
    await pointOfSalesProductListpage.validateTotalAmountInputtedWillBeReset(payment_data.total_payment);
});

test('Validate user will be redirected to product list after user click create new order button ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //tercover di e2e
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate user will be redirected to product list after user click create new order button
    await pointOfSalesProductListpage.validateAfterClickCreateNewOrderButton();
});

test('Validate plus icon button will disable when user add quantity and already met with the maximum stock of product on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_data = {product_name:'Product stock always 5', product_price:'', quantity:'5'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Search product by product name
    await pointOfSalesProductListpage.searchProduct(product_data.product_name);
    // Validate plus icon button will disable when user add quantity and already met with the maximum stock of product on mobile
    await pointOfSalesProductListpage.validatePlusButtonWillDisable(product_data);
});

test('[Deprecated] Validate user successfully create order using cash payment method after user click pay now button from product list on mobile ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Fixed Amount', value:'1500', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click back from preview popup and system will redirected to product list
    await pointOfSalesProductListpage.clickBackFromPreviewPopup(payment_data);
    // Click pay now button from product list on mobile
    await pointOfSalesProductListpage.clickPayNowButton();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('[Deprecated] Validate user successfully create order using other payment method after user click pay now button from product list on mobile ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.com', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Qris', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Fixed Amount', value:'1500', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click back from preview popup and system will redirected to product list
    await pointOfSalesProductListpage.clickBackFromPreviewPopup(payment_data);
    // Click pay now button from product list on mobile
    await pointOfSalesProductListpage.clickPayNowButton();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate tunai payment method still selected after user change payment from tunai to other payment then click back button on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // tercover di change payment
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Qris', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate tunai payment method still selected after user change payment from tunai to other payment then click back button on mobile
    await pointOfSalesProductListpage.validateDefaultPaymentStillSelectedWhenUserCancelChangePayment(payment_data);
});

test('Validate receipt order using tunai payment order and user input value of amount more than total order amount and the status order is complete on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // ngecek value kembalian
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:''}
    const channel = 'Point of Sales 1 Account'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page greater than total payment
    await pointOfSalesProductListpage.inputAmountOnPaymentPageGreaterThanTotalPaymentAndSubmit(payment_data);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1);
});

test('Validate buyer will redirected to the receipt form after buyer click from receipt url and open receipt page ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // buka bukti bayar dari link wasap, ambil url wasapnya dari API
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-', initial_name:'S*** R***** i****'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', no_order_numeric:''}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1);
    // Get order id numeric
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var order = new OrderAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(recipient_data, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant_1)
});

test('Validate buyer successfully open the receipt order when user input phone number with registered phone number that linked into the order data on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const receipt = {url:process.env[env+'_SAAS_DISCOVER_URL']+'/payment/y2ez'}
    const invalid_phone_number = '0987762'
    const unregistered_phone_number = '08817572113'
    const valid_phone_number_using_plus = '+628817572174'
    const valid_phone_number_without_plus = '628817572174'
    const valid_phone_number_without_plus_six_two = '8817572174'

    // Open buyer receipt url
    await pointOfSalesProductListpage.openReceiptBuyerUrl(receipt.url);
    // Validate error when user input invalid phone number on buyer receipt form
    await pointOfSalesProductListpage.validateInputInvalidPhoneNumber(invalid_phone_number);
    // Validate error when user input unregistered phone number on buyer receipt form
    await pointOfSalesProductListpage.validateInputUnregisteredPhoneNumber(unregistered_phone_number);
    // Validate error when user input empty phone number on buyer receipt form
    await pointOfSalesProductListpage.validateEmptyPhoneNumber();
    // Validate user can open receipt link using phone numbers start with +62
    await pointOfSalesProductListpage.validateUserCanOpenReceiptOrderUsingPhoneNumberStartPlusSixTwo(valid_phone_number_using_plus);
    // Go back from browser
    await pointOfSalesProductListpage.goBackFromBrowser();
    // Validate user can open receipt link using phone numbers start without plus 62
    await pointOfSalesProductListpage.validateUserCanOpenReceiptOrderUsingPhoneNumberStartWithoutPlus(valid_phone_number_without_plus);
    // Go back from browser
    await pointOfSalesProductListpage.goBackFromBrowser();
    // Validate user can open receipt link using phone numbers start without +62
    await pointOfSalesProductListpage.validateUserCanOpenReceiptOrderUsingPhoneNumberStartWithoutPlusSixTwo(valid_phone_number_without_plus_six_two);
});

test('Validate notes value on receipt page when user order pos without notes ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const product_variant_1 = {product_name:'Kompor Minyak - Kompor Minyak', product_price:'Rp 5.000', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'bayu@mail.com', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'Rp 5.000', no_order:'c0d75f38-042d-4e3e-8634-1cb96773f5a5', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}
    const receipt = {url:process.env[env+'_SAAS_DISCOVER_URL']+'/payment/y2ez'}

    // Open buyer receipt url
    await pointOfSalesProductListpage.openReceiptBuyerUrl(receipt.url);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number);
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant_1)
});

test('Validate notes value on receipt page when user order pos with notes ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const product_variant_1 = {product_name:'Kompor Minyak - Kompor Minyak', product_price:'Rp 5.000', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'bayu@mail.com', address:'Jln Garuda 2', city:' ', zip_code:'17222', notes:'Tolong Dikirim Secepatnya !', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'Rp 5.000', no_order:'e46a89a9-00d8-4fff-99c0-cbf23818dd98', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}
    const receipt = {url:process.env[env+'_SAAS_DISCOVER_URL']+'/payment/y2fa'}

    // Open buyer receipt url
    await pointOfSalesProductListpage.openReceiptBuyerUrl(receipt.url);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number);
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant_1)
});

test('Validate payment method value when user order using other payment method on receipt page ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const product_variant_1 = {product_name:'Kompor Minyak - Kompor Minyak', product_price:'Rp 5.000', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'bayu@mail.com', address:'Jln Garuda 2', city:' ', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Qris', total_payment:'Rp 5.000', no_order:'bfcfc1ac-8257-49b9-a2bc-047f8f9a86d9', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}
    const receipt = {url:process.env[env+'_SAAS_DISCOVER_URL']+'/payment/y2f1'}

    // Open buyer receipt url
    await pointOfSalesProductListpage.openReceiptBuyerUrl(receipt.url);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number);
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant_1)
});

test('Validate seller phone number if the seller has a phone number on receipt page ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const product_variant_1 = {product_name:'131001 test product - 131001 test product', product_price:'Rp 100.000', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Michael', phone_number:'08817572162', email:'bayu@mail.com', address:'Jln Gembira', city:' ', zip_code:'127837', notes:'-', initial_name:'M******'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'Rp 100.000', no_order:'977c503c-381a-457f-8349-d0185ec712a2', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const seller_data = {shop_name:'multia akun', seller_phone_number:'+628817572330'}
    const receipt = {url:process.env[env+'_SAAS_DISCOVER_URL']+'/payment/y2ic'}

    // Open buyer receipt url
    await pointOfSalesProductListpage.openReceiptBuyerUrl(receipt.url);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number);
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant_1)
});

test('Validate default discount type fixed amount is selected and discount fixed amount field and can change discount type shown on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    //hanya cek tadinya pake diskon trus ubah ke persentase. nanti ada create order dengan diskon
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate default discount type is fixed amount
    await pointOfSalesProductListpage.validateDefaultDiscountType();
    // Validate user can change discount type from percentage to fixed amount
    await pointOfSalesProductListpage.chooseDiscountType('Fixed Amount');
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType('Percentage');
});

test('Validate user can change discount type from fixed amount to percentage and percentage field is shown on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate default discount type is fixed amount
    await pointOfSalesProductListpage.validateDefaultDiscountType();
});

test('Validate maximum value discount for fixed amount and percentage on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType('Percentage');
    // Validate maximum value discount for percentage
    await pointOfSalesProductListpage.validateMaxDiscount('Percentage');
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType('Fixed Amount');
    // Validate maximum value discount for fixed amoun
    await pointOfSalesProductListpage.validateMaxDiscount('Fixed Amount');
});

test('Create order using cash payment method with discount percentage ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Percentage', value:'10', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Create order using other payment method with discount percentage ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Percentage', value:'5', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Create order using cash payment method with discount fixed amount ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Fixed Amount', value:'2000', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Create order using other payment method with discount fixed amount ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Fixed Amount', value:'1500', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate field discount will be reset after user click remove icon on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-1 )', async ({page})=>
{
    // hanya ngecer reset value diskon kalo di remove value si diskon di kosongin
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'3'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const discount_data = {type:'Percentage', value:'5', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Validate discount percentage value is reset
    await pointOfSalesProductListpage.validateDiscountValueWillBeResetAfterUserRemoveProduct(discount_data.type);
});

test('Validate fixed amount and percentage field allow for integer only on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-1 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'3'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate for fixed amount field only allowed input integer only
    await pointOfSalesProductListpage.validateDiscountFieldOnlyAllowIntegerOnly('Fixed Amount');
    // Validate for percentage field only allowed input integer only
    await pointOfSalesProductListpage.validateDiscountFieldOnlyAllowIntegerOnly('Percentage');
});

test('[deprecated] Validate total order price become normal after user input fixed amount discount and change to percentage discount on mobile ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const discount_data = {type:'Fixed Amount', value:'1000', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Choose fixed amount discount type
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Choose percentage discount type
    await pointOfSalesProductListpage.chooseDiscountType('Percentage');
    // Click back from promotion and discount applied popup
    await pointOfSalesProductListpage.clickBackFromPromotionAndDiscountAppliedPopup();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Click continue button from preview button
    // await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // // Validate total order price become normal after user input fixed amount discount and change to percentage discount on mobile
    // await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
});

test('[deprecated] Validate total order price become normal after user input percentage discount and change to fixed amount discount on mobile ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const discount_data = {type:'Percentage', value:'100', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Choose fixed amount discount type
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Choose percentage discount type
    await pointOfSalesProductListpage.chooseDiscountType('Fixed Amount');
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate total order price become normal after user input fixed amount discount and change to percentage discount on mobile
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
});

test('Validate successfully order from pos when the total product price is zero after user input discount one hundred percent on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    // pernah ada issue diskon 100% pas bayar white screen yang di thankyou page dan di oms ga muncul,
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Percentage', value:'100', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate search result suggestion will shown when user input minimum three character ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate search result suggestion will shown when user input minimum three character on receipt form other info
    await pointOfSalesProductListpage.validateSearchResultSuggesstionWhenUserInputThreeCharOnReceiptOrderInfo();
});

test('Validate minimum and maximum character of name field on add recipient form ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of name field on add recipient form on other info
    await pointOfSalesProductListpage.validateMinAndMaxNameFieldOnOtherInfo(recipient_data);
});

test('Validate minimum and maximum character of phone number field on add recipient form ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of phone number field on add recipient form on thank you page
    await pointOfSalesProductListpage.validateMinAndMaxPhoneNumberFieldOnOtherInfo(recipient_data);
});

test('Validate minimum and maximum character of email field on add recipient form ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of email field on add recipient form on other info
    await pointOfSalesProductListpage.validateMinAndMaxEmailFieldOnOtherInfo(recipient_data);
});

test('Validate minimum and maximum character of address field on add recipient form ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of address field on add recipient form on other info
    await pointOfSalesProductListpage.validateMinAndMaxAddressFieldOnOtherInfo(recipient_data);
});

test('Validate save button will enable if user input blank city value on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    // city ini bukan mandatori, dulu ada defect kalo blank save buttonnya disable
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate save button will disable if user input blank city value on receipt form other info
    await pointOfSalesProductListpage.validateCityFieldIsEmptyOnOtherInfo(recipient_data);
});

test('Validate minimum and maximum character of zip code field on add recipient form ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of zip code field on add recipient form on other info
    await pointOfSalesProductListpage.validateMinAndMaxZipCodeFieldOnOtherInfo(recipient_data);
});

test('Validate pos blanket will shown when user access cashier menu on mobile phone ( tags: @production-e2e-pos-smoke-parallel @production-point-of-sales @melaka-pos-production )', async ({page})=>
{
    // ini jagan misal user buka kasir di mobile , dan jalan hanya di production karena staging di allow.
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate pos blanket will shown when user access cashier menu on mobile phone
    await pointOfSalesProductListpage.validatePosBlanket();
});

test('Validate scan icon will shown beside search field on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate scan icon will shown beside search field on mobile
    await pointOfSalesProductListpage.validateIconScanner();
});

test('Validate existing cart not resetting and still on the cart when user open scan camera and click back from camera scanner on mobile ( tags:  @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Validate total order price after user select product and add quantity after open camera scan
    await pointOfSalesProductListpage.clickScanCameraButton();
    await pointOfSalesProductListpage.validateTotalOrderPriceOnProductList(product_variant_1);
    await pointOfSalesProductListpage.validateTotalNumberOfProductAndQuantityOnProductList(product_variant_1);
    // Validate total order price after user select product and add quantity after close camera scan
    await pointOfSalesProductListpage.closeCameraScanner();
    await pointOfSalesProductListpage.validateTotalOrderPriceOnProductList(product_variant_1);
    await pointOfSalesProductListpage.validateTotalNumberOfProductAndQuantityOnProductList(product_variant_1);
});

test('Validate user will redirected to the camera scanner when user go to preview cart popup pass through the camera scanner entry point on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'Tunai', total_payment:'', no_order:'', status_order:'Order Selesai'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Validate total order price after user select product and add quantity after open camera scan
    await pointOfSalesProductListpage.clickScanCameraButton();
    await pointOfSalesProductListpage.validateTotalOrderPriceOnProductList(product_variant_1);
    await pointOfSalesProductListpage.validateTotalNumberOfProductAndQuantityOnProductList(product_variant_1);
    // Go to preview cart popup
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1);
    // Click back from preview cart popup
    await pointOfSalesProductListpage.clickBackFromPreviewPopup();
    // Validate scanner camera will be opened
    await pointOfSalesProductListpage.validateCameraScannerOpened();
});

test('[deprecated] Validate user will redirected to the camera scanner when user go to payment popup pass through the camera scanner entry point on mobile ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Validate total order price after user select product and add quantity after open camera scan
    await pointOfSalesProductListpage.clickScanCameraButton();
    await pointOfSalesProductListpage.validateTotalOrderPriceOnProductList(product_variant_1);
    await pointOfSalesProductListpage.validateTotalNumberOfProductAndQuantityOnProductList(product_variant_1);
    // Go to payment popup
    await pointOfSalesProductListpage.clickPayNowButton();
    // Click back from payment popup
    // await pointOfSalesProductListpage.clickBackFromPaymentPopup();
    // // Validate scanner camera will be opened
    // await pointOfSalesProductListpage.validateCameraScannerOpened();
});

test('Validate user will redirected to the product list when user go to preview cart popup pass through the product list entry point on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Click back from preview cart popup
    await pointOfSalesProductListpage.clickBackFromPreviewPopup();
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalOrderPriceOnProductList(product_variant_1, product_variant_2);
});

test('Validate user will redirected to the product list when user go to payment popup pass through the product list entry point on pwa pos ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Go to payment popup
    await pointOfSalesProductListpage.clickPayNowButton();
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Click back from payment popup
    await pointOfSalesProductListpage.clickBackFromPaymentPopup();
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalOrderPriceOnProductList(product_variant_1, product_variant_2);
});

test('Validate successfully created order using invoice payment method and add new regular customer with notes and confirm the payment using cash payment method ( tags: @e2e-pos-smoke-parallel)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', new_status_order:'Order Selesai', payment_changes:'Rp 0', due_date:''}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}
    const confirm_payment_method = 'Tunai'

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validatePaymentMethodOnOrderDetail(payment_data.method)
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate pos order shown on piutang page and click tandai lunas button
        // TODO
    // Validate user will see entry in the Accounting Journal as Pembayaran Piutang POS
        // TODO
});

test('Validate successfully created order using invoice payment method and existing regular customer with notes and confirm the payment using other payment method ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', new_status_order:'Order Selesai', payment_changes:'Rp 0', due_date:''}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}
    const confirm_payment_method = 'E-Wallet, Kartu / Bank Transfer & Lainnya'

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate pos order shown on piutang page and click tandai lunas button
        // TODO
    // Validate user will see entry in the Accounting Journal as Pembayaran Piutang POS
        // TODO
});

test('Validate successfully created order using invoice payment method and general customer ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', due_date:''}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate receipt page when user create order using invoice payment method ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-', initial_name:'S*** R***** i****'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', due_date:'', no_order_numeric:''}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1);
    // Get order id numeric
    var apiContext2 = await request.newContext();
    var login2 = new SaasAPIBase(apiContext2);
    var order = new OrderAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(recipient_data, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant_1)
});

test('Create order using invoice payment method with discount percentage ( tags: e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Percentage', value:'10', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);

});

test('Create order using invoice payment method with discount fixed amount ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'Fixed Amount', value:'2000', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order and add new regular customer from thank you page on mobile ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate send receipt will be disable due to order with general customer
    await pointOfSalesProductListpage.validateCustomerInfoAndReceiptButton(recipient_data, payment_data)
    // Add new regular customer on thank you page
    await pointOfSalesProductListpage.addNewRegularCustomerFromThankYouPageAndUseForOrder(recipient_data1);
    // Validate send receipt will be disable due to order with general customer
    await pointOfSalesProductListpage.validateCustomerInfoAndReceiptButton(recipient_data1, payment_data)
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data1, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order and choose regular customer from thank you page and validate receipt page on mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-', initial_name:'S*** R***** i****'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', no_order_numeric:''}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1);
    // Get order id numeric
    var apiContext3 = await request.newContext();
    var login3 = new SaasAPIBase(apiContext3);
    var order = new OrderAPI(apiContext3);
    const cookies = await login3.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate send receipt will be disable due to order with general customer
    await pointOfSalesProductListpage.validateCustomerInfoAndReceiptButton(recipient_data, payment_data)
    // Add new regular customer on thank you page
    await pointOfSalesProductListpage.chooseExistingRegularCustomerFromThankYouPageAndUseForOrder(recipient_data1);
    // Validate send receipt will be disable due to order with general customer
    await pointOfSalesProductListpage.validateCustomerInfoAndReceiptButton(recipient_data1, payment_data)
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(recipient_data1, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data1.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data1, payment_data, seller_data, product_variant_1)
    test.slow();
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data1, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order and regular customer is selected then change customer button not visible on thankyou page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate change customer button will be hidden if regular customer is selected
    await pointOfSalesProductListpage.validateChangeCustomerButtonNotVisible();
});

test('Validate search result suggestion will shown when user input minimum three character on add recipient popup thank you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate search result suggestion will shown when user input minimum three character on thank you page
    await pointOfSalesProductListpage.validateSearchResultSuggesstionWhenUserInputThreeCharOnReceiptThankYouPage();
});

test('Validate minimum and maximum character of name field on add recipient form on thank you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of name field on add recipient form on thank you page
    await pointOfSalesProductListpage.validateMinAndMaxNameFieldOnThankYouPage(recipient_data1);
});

test('Validate minimum and maximum character of phone number field on add recipient form on than you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of phone number field on add recipient form on than you page
    await pointOfSalesProductListpage.validateMinAndMaxPhoneNumberFieldOnThankYouPage(recipient_data1);
});

test('Validate minimum and maximum character of email field on add recipient form on thank you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of email field on add recipient form on thank you page
    await pointOfSalesProductListpage.validateMinAndMaxEmailFieldOnThankYouPage(recipient_data1);
});

test('Validate minimum and maximum character of address field on add recipient form on thank you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of address field on add recipient form on thank you page
    await pointOfSalesProductListpage.validateMinAndMaxAddressFieldOnThankYouPage(recipient_data1);
});

test('Validate save button will disable if user input blank city value on add recipient form on thank you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate save button will disable if user input blank city value on thank you page mobile
    await pointOfSalesProductListpage.validateCityFieldIsEmptyOnThankYouPage(recipient_data1);
});

test('Validate minimum and maximum character of zip code field on add recipient form on thank you page mobile ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const recipient_data1 = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate minimum and maximum character of zip code field on add recipient form on thank you page
    await pointOfSalesProductListpage.validateMinAndMaxZipCodeFieldOnThankYouPage(recipient_data1);
});

test('Validate user can edit notes when the status order is complete ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya', new_notes:'Test update notes'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate notes on order history
    await myOrderPage.validateFirstNoteHistoryOnOrderDetail(recipient_data.notes);
    // Edit notes on order detail
    await myOrderPage.editNotes(recipient_data.notes, recipient_data.new_notes);
    // Validate notes after user edit notes on order history
    await myOrderPage.validateNoteHistoryAfterUserEditNotesOnOrderDetail(recipient_data.notes, recipient_data.new_notes);
});

test('Validate user can edit notes when the status order is outstanding ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya', new_notes:'Test update notes'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', due_date:''}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate notes on order history
    await myOrderPage.validateFirstNoteHistoryOnOrderDetail(recipient_data.notes);
    // Edit notes on order detail
    await myOrderPage.editNotes(recipient_data.notes, recipient_data.new_notes);
    // Validate notes after user edit notes on order history
    await myOrderPage.validateNoteHistoryAfterUserEditNotesOnOrderDetail(recipient_data.notes, recipient_data.new_notes);
});

test('Validate notes not change after user edit notes and user cancel edit notes and validate maximum character for notes ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya', new_notes:'Test update notes'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate user cancel input new notes
    await myOrderPage.cancelInputNewNotes(recipient_data.notes, recipient_data.new_notes);
    await myOrderPage.validateMaximumCharacterNotes();

});

test('Validate user can send receipt from order detail when the order already has receipient data and the status order is completed ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    //kirim recipt dari oms
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'-', initial_name:'S*** R***** i****'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    // Validate user can send receipt order from order detail
    await myOrderPage.clickSendReceiptButtonWhenOrderHasReceiptData();
    // Get order id numeric
    var apiContext2 = await request.newContext();
    var login2 = new SaasAPIBase(apiContext2);
    var order = new OrderAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(recipient_data, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant)
});

test('Validate user can send receipt from order detail when the order already has no receipient data and the status order is completed ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}
    const existing_recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate user can send receipt order from order detail
    await myOrderPage.clickSendReceiptButtonWhenOrderHasNoReceiptData(existing_recipient_data);
    // Get order id numeric
    var apiContext2 = await request.newContext();
    var login2 = new SaasAPIBase(apiContext2);
    var order = new OrderAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(existing_recipient_data, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(existing_recipient_data.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(existing_recipient_data, payment_data, seller_data, product_variant)
});

test('[Deprecated] Validate user can send receipt from order detail when the order already has receipient data and the status order is outstanding ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0', due_date:'', no_order_numeric:''}
    const channel = 'Point of Sales 1 Account'
    const seller_data = {shop_name:'Point of Sales 1 Account', seller_phone_number:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    // Validate user can send reminder order from order detail
    await myOrderPage.clickSendReminderButtonWhenOrderHasReceiptData(recipient_data, payment_data);
    // Get order id numeric
    var apiContext2 = await request.newContext();
    var login2 = new SaasAPIBase(apiContext2);
    var order = new OrderAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(recipient_data, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(recipient_data.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(recipient_data, payment_data, seller_data, product_variant)
});

test('[Deprecated] Validate user can send receipt from order detail when the order already has no receipient data and the status order is outstanding ( tags: )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'General', notes:'-'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Belum Lunas', payment_changes:'Rp 0', due_date:''}
    const channel = 'Point of Sales 1 Account'
    const new_recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}

    test.slow()
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new general customer
    await pointOfSalesProductListpage.chooseGeneralCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    // Validate user can send reminder order from order detail
    await myOrderPage.clickSendReminderButtonWhenOrderHasNoReceiptData(recipient_data, payment_data);
    // Get order id numeric
    var apiContext2 = await request.newContext();
    var login2 = new SaasAPIBase(apiContext2);
    var order = new OrderAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await order.getSpesificOrderId(cookies, payment_data.no_order, payment_data);
    // Validate user will redirected to the receipt page after user open receipt order link from whatsapp
    await pointOfSalesProductListpage.validateDefaultReceiptOrderForm(new_recipient_data, payment_data);
    // Input valid phone number
    await pointOfSalesProductListpage.inputPhoneNumber(new_recipient_data.phone_number)
    // Validate recipient order content
    await pointOfSalesProductListpage.validateReceiptContent(new_recipient_data, payment_data, seller_data, product_variant)
});

test('[depricated] Validate send receipt button will not shown on order detail when the status order from pos is outstanding ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    // udah ga ada status outstanding
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', new_status_order:'Order Selesai', payment_changes:'Rp 0', due_date:''}
    const channel = 'Point of Sales 1 Account'

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    // Validate action button on order detail when the status order is outstanding
    await myOrderPage.validateActionButtonOnOrderDetail(payment_data.status_order);
});

test('Validate send receipt button will not shown on order detail when the status order from pos is completed ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrder(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.status_order);
    // Validate action button on order detail when the status order is completed
    await myOrderPage.validateActionButtonOnOrderDetail(payment_data.status_order);
});

test('Validate minimum and maximum character of name field on add recipient form on order detail ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'2C5E2788-D7F8-48C5-9B3A-AB1C80DFDCEA', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Validate minimum and maximum character of name field on add recipient form on order detail
    await myOrderPage.validateMinAndMaxNameFieldOnCustomerFormOrderDetail(recipient_data);
});

test('Validate minimum and maximum character of phone number field on add recipient form on order detail ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'2C5E2788-D7F8-48C5-9B3A-AB1C80DFDCEA', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Validate minimum and maximum character of phone number field on add recipient form on order detail
    await myOrderPage.validateMinAndMaxPhoneNumberFieldOnOrderDetail(recipient_data);
});

test('Validate minimum and maximum character of email field on add recipient form on detail order ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'2C5E2788-D7F8-48C5-9B3A-AB1C80DFDCEA', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Validate minimum and maximum character of email field on add recipient form on order detail
    await myOrderPage.validateMinAndMaxEmailFieldOnOrderDetail(recipient_data);
});

test('Validate minimum and maximum character of address field on add recipient form on order detail ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'2C5E2788-D7F8-48C5-9B3A-AB1C80DFDCEA', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Validate minimum and maximum character of address field on add recipient form on order detail
    await myOrderPage.validateMinAndMaxAddressFieldOnOrderDetail(recipient_data);
});

test('Validate save button will disable if user input blank city value on order detail ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'2C5E2788-D7F8-48C5-9B3A-AB1C80DFDCEA', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Validate save button will disable if user input blank city value on receipt form order detail
    await myOrderPage.validateCityFieldIsEmptyOnOrderDetail(recipient_data);
});

test('Validate minimum and maximum character of zip code field on add recipient form on order detail ( tags: @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const recipient_data = {type:'Regular', name:'Bayu Heridansyah', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-', initial_name:'B*** H**********'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'2C5E2788-D7F8-48C5-9B3A-AB1C80DFDCEA', status_order:'Order Selesai', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Validate minimum and maximum character of zip code field on add recipient form on other info
    await myOrderPage.validateMinAndMaxZipCodeFieldOnOrderDetail(recipient_data);
});

test('Create order using cash payment method with discount percentage on desktop ( tags: @dekstop-e2e-pos-smoke-parallel @dekstop-point-of-sales @smoke-point-of-sales-parallel-desktop @nightly-point-of-sales-desktop )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Kasir'
    const discount_data = {type:'Percentage', value:'10', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktop(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using other payment method and existing regular customer with notes on desktop ( tags: @dekstop-e2e-pos-smoke-parallel @desktop-point-of-sales @smoke-point-of-sales-parallel-desktop @nightly-point-of-sales-desktop )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'SDET Random ijdkb', phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'KABUPATEN BEKASI', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'E-Wallet, Kartu / Bank Transfer & Lainnya', spesific_payment:'Gopay', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Kasir'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktop(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotesOnDesktop(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Create order using invoice payment method with discount fixed amount on desktop ( tags: @dekstop-e2e-pos-smoke-parallel @desktop-point-of-sales @smoke-point-of-sales-parallel-desktop @nightly-point-of-sales-desktop )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:'Amrin Siagian', phone_number:'08111111111', email:'adi@hypefast.id', address:'', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'-'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', payment_changes:'Rp 0'}
    const channel = 'Kasir'
    const discount_data = {type:'Fixed Amount', value:'2000', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.chooseExistingRegularCustomerAndUseForOrderOnDesktop(recipient_data);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Open discount on the fly popup
    await pointOfSalesProductListpage.openDiscountOnTheFlyPopup();
    // Validate user can change discount type from fixed amount to percentage
    await pointOfSalesProductListpage.chooseDiscountType(discount_data.type);
    // Input discount and validate total payment
    await pointOfSalesProductListpage.inputDiscountAndValidateTotalPayment(discount_data, payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
});

test('Validate successfully created order using invoice payment method and add new regular customer with notes and confirm the payment using cash payment method on desktop ( tags: @dekstop-e2e-pos-smoke-parallel @desktop-point-of-sales @smoke-point-of-sales-parallel-desktop @nightly-point-of-sales-desktop )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Invoice/Kasbon', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai', new_status_order:'Order Selesai', payment_changes:'Rp 0', due_date:''}
    const channel = 'Kasir'
    const discount_data = {type:'', value:'', discount_price:''}
    const confirm_payment_method = 'Tunai'

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductListOnDesktop(product_variant_1, product_variant_2);
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant_1, product_variant_2);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrderOnDesktop(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotesOnDesktop(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant_1, product_variant_2);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Go to outstanding child tab
    await myOrderPage.selectSpesificTab('Selesai');
    await myOrderPage.selectSpesificChildTab('Order Selesai');
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListPointOfSales(payment_data, product_variant_1, product_variant_2);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetailOnDesktop(channel, recipient_data, payment_data);
    await myOrderPage.validatePaymentMethodOnOrderDetail(payment_data.method)
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant_1, product_variant_2);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant_1, product_variant_2);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.status_order);
    // Validate pos order shown on piutang page and click tandai lunas button
        // TODO
    // Validate user will see entry in the Accounting Journal as Pembayaran Piutang POS
        // TODO
});

test('Validate user can return the order ( tags: @e2e-pos-smoke-parallel @point-of-sales  @smoke-point-of-sales-parallel-2 @nightly-point-of-sales-2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number:'08817572174', email:'sdet@hypefast.id', address:'Jl Garuda 2', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'', status_order:'Order Selesai',new_status_order:'Order Telah Diretur', payment_changes:'Rp 0'}
    const channel = 'Point of Sales 1 Account'
    const discount_data = {type:'', value:'', discount_price:''}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewOrderCartPopup(payment_data, product_variant);
    // Add new regular customer
    await pointOfSalesProductListpage.addNewRegularCustomerAndUseForOrder(recipient_data);
    // Add notes for pos order
    await pointOfSalesProductListpage.inputNotes(recipient_data.notes);
    // Choose payment method
    await pointOfSalesProductListpage.choosePaymentMethod(payment_data);
    // Click continue button from preview button
    await pointOfSalesProductListpage.clickContinueButtonFromPreviewPopup();
    // Input amount on payment page
    await pointOfSalesProductListpage.inputAmountOnPaymentPageAndSubmit(payment_data.total_payment);
    // Validate success transaction popup content
    await pointOfSalesProductListpage.validateSuccessTransactionPopupContent(recipient_data, payment_data, product_variant);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Return order
    await myOrderPage.clickReturnButtonFromOrderList();
    await myOrderPage.validateDefaultReturnPopup(channel, payment_data.no_order, product_variant.product_name, product_variant.product_price, product_variant.quantity, payment_data.total_payment);
    await myOrderPage.returnTheOrder(product_variant.quantity, payment_data.total_payment)
    // Validate status order after success return the order
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    await myOrderPage.validateOrderListAfterSuccessReturnOrderPointOfSales(payment_data, product_variant);
    await myOrderPage.validateRecipientPointOfSalesOnOrderDetail(channel, recipient_data, payment_data, payment_data.new_status_order);
    await myOrderPage.validateProductNamePointOfSalesOnOrderDetail(product_variant);
    await myOrderPage.validateProductPricesPointOfSalesOnOrderDetail(discount_data, product_variant);
    await myOrderPage.validateOrderHistoryPointOfSalesOnOrderDetail(payment_data.new_status_order);
});

test('Validate user can input return quanitity greater than order quantity ( tags: @point-of-sales @nightly-point-of-sales-1 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const payment_data = {method:'Tunai', spesific_payment:'No Spesific', total_payment:'', no_order:'827128D5-54FF-429A-86F8-A9A4D2B92D12', status_order:'Order Selesai',new_status_order:'Order Telah Diretur', payment_changes:'Rp 0'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Validate pos order on my order
    await myOrderPage.directlyGoToMyOrderPage();
    // Dismiss notification popup
    await homePage.checkNotificationReminder();
    // Validate pos order on oms page
    await myOrderPage.searchOrder('No. Order', payment_data.no_order);
    // Return order
    await myOrderPage.clickReturnButtonFromOrderList();
    // Validate user can input return quanitity greater than order quantity
    await myOrderPage.inputReturnQuantityGreaterThanOrderQuantity(product_variant.quantity, payment_data.total_payment);
});

test('Validate user pos will failed to add new customer phone number with any format if the phone number already exist and user will see failed snackbar when user change focus to another field ( tags: @point-of-sales )', async ({page})=>
{
    // Skeleton for story SAAS-14214
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const open_cashier_balance = '1000'
    const product_variant = {product_name:'', product_price:'', quantity:'1'}
    const recipient_data = {type:'Regular', name:await randomizer.RandomName(), phone_number_1:'08817572174', phone_number_2:'628817572174',phone_number_3:'+628817572174', email:'sdet@hypefast.id', address:'Jln Garuda 2', city:'Kota Jakarta Pusat', zip_code:'17222', notes:'Tolong dikirim secepatnya'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant);
    // Click continue button
    await pointOfSalesProductListpage.clickContinueButton();
    // Validate user pos will failed to add new customer phone number with format 0xx if the phone number already exist and user will see failed snackbar when user change focus to another field
    await pointOfSalesProductListpage.validateCustomerPhoneNumberAlreadyExist(recipient_data, recipient_data.phone_number_1, recipient_data.phone_number_2, recipient_data.phone_number_3);
});
