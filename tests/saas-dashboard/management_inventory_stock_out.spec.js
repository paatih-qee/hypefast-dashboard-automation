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
});

test('Verified user fill stock in form for pengembalian( tags: @melaka-product-list )', async ({page})=>
{
    const order_data = {order_id:'', marketplace_name:'', shipping_name:'', shipping_id:'', product_name:''}

    // saas-2126
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock in page
    await managementInventoryProductListPage.accessNewStockMovementStockIn();
    // select pengembalian
    await managementInventoryStockInPage.validateStockInAfterSelectPengembalian(order_data);
});

test('Verified User fill stock out form for Barang Rusak atau Hilang( tags: @melaka-product-list )', async ({page})=>
{   
    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // select category
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
});

test('Verified user add stock out( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutRusakDanHilang(product1,product2);
});

test('Validate product summary nilai inventori is decrased if there are stock movement (stock out)( tags: @melaka-product-list )', async ({page})=>
{
    // saas-227
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // validate product summary
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutRusakDanHilang(product1,product2);
    // access to daftar product page
    await homePage.goToProductListSubmenu();
    // validate summary
});

test('Validate user add and remove product for stock out( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const new_product = {product_name:'', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // select category
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // validate add product and remove product from popup modal
    await managementInventoryStockOutPage.stockOutAddAndRemoveProductFromPopup(new_product, product1, product2);
});

test('Validate stock out using product with variant( tags: @melaka-product-list )', async ({page})=>
{
    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access to stock out product with variant
    await managementInventoryStockOutPage.stockOutProductWithVariant();
});

test('Validate Stock out using bulk update( tags: @melaka-product-list )', async ({page})=>
{
    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // add the product
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // change product stock using bulk update and validate
    await managementInventoryStockOutPage.validateProductStockBulkUpdate(product1, product2);
});

test('Validate Stock out using single update( tags: @melaka-product-list )', async ({page})=>
{
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // input stock in form
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // add the product
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1,product2);
    // input single stock and harga modal
    await managementInventoryStockOutPage.singleUpdateStockOut(product1,product2);
    // validate product in product list
    await managementInventoryStockOutPage.validateProductAddedToProductList(product1,product2);
});

