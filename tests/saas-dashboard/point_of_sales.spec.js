const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');

let saaSDashboard, loginPage, homePage, pointOfSalesProductListpage, env

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    loginPage = saaSDashboard.getLoginPage();
    homePage = saaSDashboard.getHomePage();
    pointOfSalesProductListpage = saaSDashboard.getPointOfSalesProductListPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Validate default product list if there are product available ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate default plus button is enable and minus button is disable on mobile
    await pointOfSalesProductListpage.validateDefaultProductList();
});

test('[Defect SAAS-9703] Validate total order price after user select product and add quantity ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product_variant_1 = {product_name:'', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
});

test('Validate product name on the product list if the product has no variant ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product_name = 'TONG KUNING'

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate product name on the product list if the product there is no variant
    await pointOfSalesProductListpage.validateProductNameIfThereIsNoVariantOnTheProductList(product_name);
});

test('Validate product name on the product list if the product has variant ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product = {product_name:'2010 radio', product_variant_name:'radio hitam-jumbo'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate product name on the product list if the product there is no variant
    await pointOfSalesProductListpage.validateProductNameIfThereIsVariantOnTheProductList(product);
});

test('Validate empty product list state will shown when there is no product on master product ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_VERIFIED_USER_PASSWORD']}
    const product = {product_name:'2010 radio', product_variant_name:'radio hitam-jumbo'};

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate empty product list state will shown when there is no product on master product
    await pointOfSalesProductListpage.validateEmptyStateNoProductList(product);
});

test('Validate preview and pay now button will be enable when user has added product quantity ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product_variant = {product_name:'', product_price:'', quantity:'1'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate empty product list state will shown when there is no product on master product
    await pointOfSalesProductListpage.validatePreviewAndPayButtonIsEnable(product_variant);
});

test('Validate preview popup cart order ( tags: @point-of-sales )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']}
    const product_variant_1 = {product_name:'', product_price:'', quantity:'3'}
    const product_variant_2 = {product_name:'', product_price:'', quantity:'2'}

    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to cashier page
    await homePage.goToCashierMenu();
    // Validate total order price after user select product and add quantity
    await pointOfSalesProductListpage.validateTotalQuantityAndOrderPriceProductList(product_variant_1, product_variant_2);
    // Click preview button
    await pointOfSalesProductListpage.clickPreviewButton();
    // Validate preview cart popop
    await pointOfSalesProductListpage.validatePreviewPopup(product_variant_1, product_variant_2);
});
