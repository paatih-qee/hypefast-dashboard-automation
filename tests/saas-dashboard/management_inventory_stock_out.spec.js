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

test('Verified User fill stock out form for Barang Rusak atau Hilang( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{   
    // saas-221 // saas-3162 
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    ////await managementInventoryProductListPage.accessNewStockMovementStockOut();
    await managementInventoryProductListPage.accessStockMovement();
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // select category
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
});

test('Verified user add stock out( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-221 // saas-3164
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

test('Validate stock movement detail if there are stock movement (stock out)( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',total_stock_out:'2',cost_price:'111',total_cost_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const movement_info = {category_activity:'', activity_date:'', saving_notes:'only for testing'};
    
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
    await managementInventoryStockOutPage.stockOutWithCostPriceRusakDanHilang(product1);
    // access stock movement 
    await managementInventoryStockMovementPage.validateStockOutProductDamageAndLost(movement_info,product1);
    // validate summary
});

test('Validate user add and remove product for stock out( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const new_product = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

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

test('Validate stock out using product with variant( tags:@stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-serial )', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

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
    await managementInventoryStockOutPage.stockOutProductWithVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Validate Stock out using bulk update( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01',product_stock_out_stock:'2', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02',product_stock_out_stock:'2', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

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
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // change product stock using bulk update and validate
    await managementInventoryStockOutPage.validateProductStockBulkUpdate(product1, product2);
});

test('// Defect SAAS-5770 Validate Stock out using single update( tags: @stock-out-done-adjust @melaka-product-list @melaka-regression-basic-stock-parallel @basic-stock-smoke-parallel)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product3 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221 // saas-3162 // saas-3164 // saas-3162 // saas-3164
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
    // add another product to check its not reset the curent value
    // adjust toautomate SAAS-3880
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product3);
    // validate product in product list
    await managementInventoryStockOutPage.validateProductAddedToProductList(product1,product2);
});

test('Verified User click pilih semua and reset button stock out ( tags:@stock-out-done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-3163 // saas-3164
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // input stock in form
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // add the product
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // validate bulk update and reset checklist
    await managementInventoryStockOutPage.validateBulkUpdateAndReset();
    
});

test('Verified User bulk remove product for stock out( tags: @stock-out-done-adjust @melaka-product-list @melaka-serial @melaka-regression-basic-stock-serial @basic-stock-smoke-serial)', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-3163 // saas-3164
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // input stock in form
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // add the product
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // remove the product using bulk update
    await managementInventoryStockOutPage.validateRemoveBulkUpdate(product1, product2);
    // re-add product after delete the product , adjust touatomate SAAS-3910
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
});

test('Verified user Melaka market add stock out( tags: @reseller-platform-r2)', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product1 = {product_name:'auto melaka market 080501', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'auto melaka market 090501', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    
    // saas-221 // saas-3164
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutRusakDanHilang(product1,product2);
});

test('Validate user melaka market stock out using product with variant( tags: @reseller-platform-r2 )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {product_name:'auto variant mm v080502', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-221
    // Go to login page from landing page
    await landingPage.goToLandingpage();
    await landingPage.goToLoginPage();
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToProductListSubmenu();
    // access to stock out page
    await managementInventoryProductListPage.accessNewStockMovementStockOut();
    // access to stock out product with variant
    await managementInventoryStockOutPage.stockOutProductWithVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
});