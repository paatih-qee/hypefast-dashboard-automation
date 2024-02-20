const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saasDashboard, landingPage, editProfilePage, registerPage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockMapping, managementInventoryChannelAndStockAllocationPage,
    env

test.describe.configure({ mode: 'parallel' });

//all palarel
//prodak yang di pakai jangan di pakai test manual, biasanya prodaknya di tandai namingnya pake nama auto, di akun a dan b
//less flaky
//akun shoppe kadang ga bisa nambah prodak atau edit karena kena pinalti, untuk production
//untuk file ini semua test jalan di staging, tidak di production
//beberapa ga ada tag karena udah depricated pagenya karena refamp, berarti udah ga valid dan ga perlu di runing
//@e2e-inventory-product-list-staging-dekstop-palarel

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    registerPage = saasDashboard.getRegisterPage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockMapping = saasDashboard.getManagementInventoryStockMapping();
    managementInventoryChannelAndStockAllocationPage = saasDashboard.getManagementInventoryChannelAndStockAllocation();
    env = process.env.ENV;
});

test('verified user not have any connection and have no product, and click add connection placeholder ( tags: @melaka-product-list @melaka-parallel @melaka-regression-product-list-parallel @smoke-test-melaka-inventory-parallel)', async ({page})=>
{
    // tidak usah karena hanya cek page bloking ke mp koneksi kalo akses page prodak list
    // saas-443 // saas-233
    const email = 'discount_automation_test@mail.com';
    const password = 'Testingdev123!';
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist no connection
    await managementInventoryProductListPage.validateNoConnectionEmptyProduct();
    // click add new connection placeholder
    await managementInventoryProductListPage.clickAddMarketplaceConnection();
});

test('verified user not have any connection and have product on product list, and click add connection placeholder(tags: @melaka-product-list @melaka-parallel @melaka-regression-products-parallel @smoke-test-melaka-inventory-parallel)', async ({page})=>
{
// haya cek ad koneksi user ke marketplace
    // saas-443
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product_summary = {total_product:'', inventory_value:'', total_stock_value:''}
    const email = 'notconnect@mail.com';
    const password = 'Testingdev123!';

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(email,password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist no connection
    await managementInventoryProductListPage.validateNoConnectionHaveProduct(product,product_summary);
    // click add new connection placeholder
    await managementInventoryProductListPage.clickAddMarketplaceConnection();
});

test('New user register and validate offline channel create automatically after user verified(tags: @melaka-product-list)', async ({page})=>
{
    //depricated
    const new_user1 = {name:randomizer.RandomChar(), email:randomizer.RandomEmail(), phone:randomizer.RandomPhoneNumber(), password:randomizer.RandomPassword()}
    const offline_channel = '';

    await registerPage.goToRegisterPage();
    await registerPage.registerNewUserToSAASDashboard(new_user1);
    await homePage.verifyAvatar(await new_user1.name);
    await homePage.clickKeluarMenu();
    await loginPage.loginWithCertainAccountToSaaSDashboard(new_user1.email, new_user1.password);
    //verified the account
    await homePage.clickEditProfileMenu();
    await editProfilePage.verifyUnverifiedAccount(unverified_account_data);
    //access to product page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    //validate offline channel name
    await managementInventoryProductListPage.validateOfflineChannel(new_user1 , offline_channel);
    //change email
    //access product page as unverified user
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate product list unverified user
    // access verified user
    // access product page as verified user
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // revalidate offline channel name is not change
    await managementInventoryProductListPage.revalidateOfflineChannel(offline_channel);
    // user access to edit profile page
    // edit user name
    // access product page as verified user
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // revalidate offline channel name is not change
    await managementInventoryProductListPage.revalidateOfflineChannel(offline_channel);
});

test.skip('verified user only connect to tokopedia access product list (tags: @melaka-product-list)', async ({page})=>
{
    // depricated udah ga ada chanell and stock alocation page
    // SAAS-671
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product_summary = {total_product:'', inventory_value:'', total_stock_value:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (only connect to tokopedia)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist tokopedia only
    await managementInventoryProductListPage.productListTokopediaOnly();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationTokopediaOnly();
    // access to stock movement
});

test.skip('verified user only connect to shopee access product list (tags: @melaka-product-list)', async ({page})=>
{
    // SAAS-671
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product_summary = {total_product:'', inventory_value:'', total_stock_value:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (only connect to shopee)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist shopee only
    await managementInventoryProductListPage.productListShopeeOnly();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationShopeeOnly();
    // access to stock movement
});

test.skip('verified user only connect to tiktok access product list (tags: @melaka-product-list)', async ({page})=>
{
    // SAAS-671
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product_summary = {total_product:'', inventory_value:'', total_stock_value:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (only connect to tiktok)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist tiktok only
    await managementInventoryProductListPage.productListTiktokOnly();
    // Access to channel allocation page
    await managementInventoryProductListPage.productListClickChannelAndStock();
    await managementInventoryChannelAndStockAllocationPage.channelAndAllocationTiktokOnly();
    // access to stock movement
});

test('User validate sort popup product and close sort popup (tags:@sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    //tercover di test lain
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate sort popup
    await managementInventoryProductListPage.validateSortPopUp();
    // validate close sort popup
    await managementInventoryProductListPage.validateCloseSortPopUp();
});

test('User sort product using penjualan-paling laku (tags: @e2e-inventory-product-list-staging-dekstop-palarel @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const sort_category = 'Penjualan';
    const sort_option = 'penjualan paling laku';
    const product = {product_name:'auto rantang 0507002', product_sku:'AUT-Z-42546', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product penjualan paling laku
    await managementInventoryProductListPage.productSortBy(sort_category,sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option,product);
});

test('User sort product using penjualan - Paling kurang laku (tags: @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    // udah di wakilin di test lain
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const sort_category = 'Penjualan';
    const sort_option = 'penjualan paling kurang laku';
    const product = {product_name:'auto poster 0507001', product_sku:'AUT-Z-13791', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product penjualan paling kurang laku
    await managementInventoryProductListPage.productSortBy(sort_category,sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product using jumlah stok - Paling banyak (tags: @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    // udah di wakilin test lain
    const email = process.env[env+'_SAAS_VENDOR_DUA_EMAIL'];
    const password = process.env[env+'_SAAS_VENDOR_DUA_PASSWORD'];
    const sort_category = 'jumlah stok';
    const sort_option = 'jumlah stok paling banyak';
    const product = {product_name:'auto kaos 1505002', product_sku:'ak-150502-s', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product jumlah stok paling banyak 
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product using jumlah stok - Paling sedikit (tags: @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    // udah di test di test lain
    const email = process.env[env+'_SAAS_VENDOR_DUA_EMAIL'];
    const password = process.env[env+'_SAAS_VENDOR_DUA_PASSWORD'];
    const sort_category = 'jumlah stok';
    const sort_option = 'jumlah stok paling sedikit';
    const product = {product_name:'auto kaos 1505002', product_sku:'ak-150502-s', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product jumlah stok paling sedikit
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product using umur stok - terbaru (tags: @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    // tidak perlu karena di front end data prodak ga kliatan
    const email = process.env[env+'_SAAS_VENDOR_DUA_EMAIL'];
    const password = process.env[env+'_SAAS_VENDOR_DUA_PASSWORD'];
    const sort_category = 'umur stok';
    const sort_option = 'umur stok terbaru';
    const product = {product_name:'auto kaos 1505002', product_sku:'ak-150502-s', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product jumlah stok paling sedikit
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product using umur stok - terlama (tags:@sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const sort_category = 'umur stok';
    const sort_option = 'umur stok terlama';
    const product = {product_name:'auto poster 0507001', product_sku:'AUT-Z-13791', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product jumlah stok paling banyak 
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product using waktu penjualan - terbaru (tags: @e2e-inventory-product-list-staging-dekstop-palarel @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const sort_category = 'waktu penjualan';
    const sort_option = 'waktu penjualan terbaru';
    const product = {product_name:'auto rantang 0507002', product_sku:'AUT-Z-42546', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product waktu penjualan terbaru
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product using waktu penjualan - terlama (tags:@sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const sort_category = 'waktu penjualan';
    const sort_option = 'waktu penjualan terlama';
    const product = {product_name:'auto poster 0507001', product_sku:'AUT-Z-13791', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product waktu penjualan terlama 
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.productValidateSortBy(sort_option, product);
});

test('User sort product and validate atur ulang(tags: @sort-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const sort_category = 'waktu penjualan';
    const sort_option = 'waktu penjualan terlama';
    const product = {product_name:'auto rantang 0507002', product_sku:'AUT-Z-42546', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // sort product waktu penjualan terlama 
    await managementInventoryProductListPage.productSortBy(sort_category, sort_option);
    // validate first list product
    await managementInventoryProductListPage.resetSortAndValidate(product);
});

test('User validate search product by product name (tags: @e2e-inventory-product-list-staging-dekstop-palarel @search-test @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
    const product1 = {product_name:'Auto shopee 231001', product_sku:'SP2301', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto shopee 221001', product_sku:'SP2201', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate search by product name
    await managementInventoryProductListPage.searchProductNameAndValidate(product1, product2);
});

test('User validate search product by product SKU (tags: @e2e-inventory-product-list-staging-dekstop-palarel @search-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
    const product1 = {product_name:'Auto shopee 231001', product_sku:'SP2301', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto shopee 221001', product_sku:'SP2201', product_available_stock:'99',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate search by product sku
    await managementInventoryProductListPage.searchProductSkuAndValidate(product1, product2);
});

test('User validate search product not found (tags : @e2e-inventory-product-list-staging-dekstop-palarel @search-done @inventori-stok-r3 @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    //kadang flaky karena 
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];

    // SAAS-222
    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate search by product sku
    await managementInventoryProductListPage.searchProductNotFound();
});

// testcase deprecated due to pemetaan product page no more exist
test('User validate daftar produk and pemetaan produk on mobile view (tags:)', async ({page})=>
{
    //depricated udah ga ada pemetaan live
    const email = process.env[env+'_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    const password = process.env[env+'_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    await loginPage.goToLoginPage();
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // access to daftar produk page on mobile view
    await homePage.goToDaftarProdukSubmenu();
    // validate daftar produk page on mobile view
    await managementInventoryProductListPage.validateProductListPageStaticText();
    // access to pemetaan produk page on mobile view
    await homePage.goToPemetaanProdukSubmenu();
    // validate pemetaan produk page on mobile view
    await productListPage.validateProductIsExist();
});
