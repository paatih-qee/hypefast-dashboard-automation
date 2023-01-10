const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saasDashboard = new SaaSDashboard(page);
    landingPage = saasDashboard.getLandingPage();
    loginPage = saasDashboard.getLoginPage();
    homePage = saasDashboard.getHomePage();
    productListPage = saasDashboard.getProductListPage();
    managementInventoryProductListPage = SaaSDashboard.getManagementInventoryProductListPage();

});

test('verified user not have any connection and have no product, and click add connection placeholder'), async ({page})=>
{
    // saas-403
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist no connection
    await managementInventoryProductListPage.validateNoConnectionEmptyProduct();
    // click add new connection placeholder
    await managementInventoryProductListPage.clickAddMarketplaceConnection();
}

test('verified user not have any connection and have product on product list, and click add connection placeholder'), async ({page})=>
{
    // saas-403
    const product = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product_summary = {total_product:'', inventory_value:'', total_stock_value:''}

    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate productlist no connection
    await managementInventoryProductListPage.validateNoConnectionHaveProduct(product,product_summary);
    // click add new connection placeholder
    await managementInventoryProductListPage.clickAddMarketplaceConnection();
}