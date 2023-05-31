const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    editProfilePage = saasDashboard.getEditProfilePage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockInPage = saasDashboard.getManagementInventoryStockInPage();
    managementInventoryStockOutPage = saasDashboard.getManagementInventoryStockOutPage();
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
    env = process.env.ENV;
});

test('Verified User validate no unread notification( tags: inapp-parallel)', async ({page})=>
{   
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login with account no notif
    await loginPage.loginWithPromotionAccount();
    // validate no notification
    await homePage.validateNoUnreadBellNotif();
    // click bell validate no notif
    await homePage.clickBellNoNotification();
});

test('Verified User validate counter unread notification is increased when there are new notification( tags: inapp-parallel)', async ({page})=>
{   
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'', product_sku:'', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'', body:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using account with notification more than 1 but less than 99
    await loginPage.loginWithPromotionAccount();
    // validate first notif before login
    await homePage.validateIniatalTotalUnreadBellNotif(unread);
    // access to product page and validate current stock
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await managementInventoryProductListPage.getProductStock(product);
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access stock out using current stock -1
    await managementInventoryStockOutPage.stockOutToLow(product);
    // validate new notif +1
    await homePage.validateTotalUnreadBellAfterNewNotif(unread)
    // click bell notif
    await homePage.clickBellNotification();
    // validate low stock notification
    await homePage.validateContentNotification(notification);
    await homePage.clickFirstNotification();
    // access to stock in 
    await homePage.goToProductListSubmenu();
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // input stock in using using stock
    await managementInventoryStockInPage.stockInToLow(product);
});

test('Verified User validate notification for low stock and redirection to stock movemement page( tags: inapp-parallel)', async ({page})=>
{   
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'', product_sku:'', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'', body:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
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

test('Verified User validate max notification counter on bell is 99( tags: inapp-parallel)', async ({page})=>
{   
    const unread = {initial:'', curr_unread:''}
    const product = {product_name:'', product_sku:'', initial_stock:'', using_stock:''}
    // low stock notif
    const notification = {title:'', body:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using user with max unread notif (more than 99 notif)
    await loginPage.loginWithPromotionAccount();
    // validate no notification
    await homePage.validateMaxUnreadBellNotif();
    // access to product page and validate current stock
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    await managementInventoryProductListPage.getProductStock(product);
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access stock out using current stock -1
    await managementInventoryStockOutPage.stockOutToLow(product);
    // validate new notif not change
    await homePage.validateMaxUnreadBellAfterNewNotif();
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
    await homePage.validateMaxUnreadBellNotif();
});