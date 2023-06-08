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
    registerPage = saasDashboard.getRegisterPage();
    loginPage = saasDashboard.getLoginPage();
    editProfileChangeEmailPage = saasDashboard.getChangeEmailPage();
    editProfileChangePasswordPage = saasDashboard.getChangePasswordPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = saasDashboard.getManagementInventoryProductListPage();
    managementInventoryStockMapping = saasDashboard.getManagementInventoryStockMapping();
    managementInventoryChannelAndStockAllocationPage = saasDashboard.getManagementInventoryChannelAndStockAllocation();

});

test('verified user not have any connection and have no product, and click add connection placeholder ( tags: @melaka-product-list @melaka-parallel @melaka-regression-product-list-parallel @smoke-test-melaka-inventory-parallel)', async ({page})=>
{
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
