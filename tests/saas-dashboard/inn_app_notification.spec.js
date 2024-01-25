const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
let env = process.env.ENV;
let saaSDashboard, landingPage, homePage, loginPage, editProfilePage, editProfileChangeEmailPage, editProfileChangePasswordPage,
productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockOutPage, managementInventoryStockMovementPage,
detailEventPage, inventoryStockPage

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    landingPage = saaSDashboard.getLandingPage();
    editProfilePage = saaSDashboard.getEditProfilePage();
    loginPage = saaSDashboard.getLoginPage();
    editProfileChangeEmailPage = saaSDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saaSDashboard.getChangePasswordPage();
    homePage = saaSDashboard.getHomePage();
    productListPage = saaSDashboard.getProductListPage();
    managementInventoryProductListPage = saaSDashboard.getManagementInventoryProductListPage();
    managementInventoryStockInPage = saaSDashboard.getManagementInventoryStockInPage();
    managementInventoryStockOutPage = saaSDashboard.getManagementInventoryStockOutPage();
    managementInventoryStockMovementPage = saaSDashboard.getManagementInventoryStockMovementPage();
    detailEventPage = saaSDashboard.getDetailEventPage();
    inventoryStockPage = saaSDashboard.getInventoryStockPage();
});

test('Verified User validate no unread notification( tags:@inapp-test @inapp-parallel @inapp-nightly-parallel @inapp-smoke-serial )', async ({page})=>
{   
    const email = process.env[env+'_EMTPY_NOTIF_USERNAME'];
    const password = process.env[env+'_EMPTY_NOTIF_PASSWORD'];

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login with account no notif
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // validate no notification
    await homePage.validateNoUnreadBellNotif();
    // click bell validate no notif
    await homePage.clickBellNoNotification();
});

test('Verified User validate counter unread notification is increased when there are new notification( tags: @inapp-test @inapp-parallel @inapp-nightly-parallel @inapp-smoke-serial )', async ({page})=>
{   
    const email = process.env[env+'_AKUN_NOTIF_USERNAME'];
    const password = process.env[env+'_AKUN_NOTIF_PASSWORD'];
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'Auto Rantang 0507002', product_sku:'AUT-Z-42546', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'Stok Menipis', body:'Segera tambahkan stok untuk produk auto rantang 0507002 untuk menghindari stok habis!'}

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using account with notification more than 1 but less than 99
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // validate first notif before login
    await homePage.validateIniatalTotalUnreadBellNotif(unread);
    // access to product page and validate current stock
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.getProductStock(product);
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // access stock out using current stock -1
    await managementInventoryStockOutPage.stockOutToLow(product);
    //await managementInventoryStockMovementPage.stockMovementPageStaticText();
    // validate new notif +1
    await homePage.goToProductListSubmenu();
    await homePage.validateTotalUnreadBellAfterNewNotif(unread)
    // click bell notif
    await homePage.clickBellNotification();
    // validate low stock notification
    await homePage.validateContentNotification(notification);
    await homePage.clickFirstNotification();
    // input stock in using using stock
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    await managementInventoryStockInPage.stockInToLow(product);
});

test('Verified User validate notification for low stock and redirection to stock movemement page( tags:@inapp-parallel)', async ({page})=>
{   
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'', product_sku:'', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'', body:''}

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using user with 0 unread notif
    await loginPage.loginWithPromotionAccount();
    // validate no notification
    await homePage.validateNoUnreadBellNotif();
    // access to product page and validate current stock
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await managementInventoryProductListPage.getProductStock(product);
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access stock out using current stock -1
    await managementInventoryStockOutPage.stockOutToLow(product);
    // validate new notif +1
    await homePage.validateOneUnreadBellAfterNewNotif();
    await homePage.clickBellNotification();
    // validate low stock notification
    await homePage.validateContentNotification(notification);
    await homePage.clickFirstNotification();
    // access to stock in 
    await homePage.goToProductListSubmenu();
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in using using stock
    await managementInventoryStockInPage.stockInToLow(product);
    // validate no notification
    await homePage.validateNoUnreadBellNotif();
});

test('Verified User validate max notification counter on bell is 99 ( tags: @inapp-test @inapp-parallel @inapp-nightly-parallel @inapp-smoke-serial)', async ({page})=>
{   
    const email = process.env[env+'_MAX_NOTIF_USERNAME'];
    const password = process.env[env+'_MAX_NOTIF_PASSWORD'];
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'Auto Produk Notif 001', product_sku:'AUT-Z-61849', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'Stok Menipis', body:'Segera tambahkan stok untuk produk auto produk notif 001 untuk menghindari stok habis!'}

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using account with notification more than 1 but less than 99
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // validate no notification
    await homePage.validateMaxUnreadBellNotif();
    // access to product page and validate current stock
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.getProductStock(product);
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    await managementInventoryStockOutPage.stockOutToLow(product);
    // validate new notif not change
    await homePage.goToProductListSubmenu();
    await homePage.validateMaxUnreadBellAfterNewNotif();
    await homePage.clickBellNotification();
    // validate low stock notification
    await homePage.validateContentNotification(notification);
    await homePage.clickFirstNotification();
    // input stock in using using stock
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    await managementInventoryStockInPage.stockInToLow(product);
    // validate no notification
    await homePage.validateMaxUnreadBellNotif();
});

test('Verified User validate notification for webinar( tags:@inapp-test @inapp-parallel @inapp-nightly-parallel @inapp-smoke-serial )', async ({page})=>
{   
    const email = process.env[env+'_DISC_SHOPEE_ONLY_USERNAME'];
    const password = process.env[env+'_DISC_SHOPEE_ONLY_PASSWORD'];
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'', product_sku:'', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'Webinar Baru', body:'Segera daftar untuk ikutan Webinar Baru di Melaka!'}

    // Go to login page from landing page
    await loginPage.goToLoginPage();
    // login using account with notification more than 1 but less than 99
    await loginPage.loginWithCertainAccountToSaaSDashboard(email, password);
    // validate no notification
    await homePage.clickBellNotification();
    // validate content webinar
    await homePage.validateContentNotification(notification);
    await homePage.clickFirstNotification();
    // validate redirect to webinar page as login user
    await landingPage.validateHeaderAsLogin();
});