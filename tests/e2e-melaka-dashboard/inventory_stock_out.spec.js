const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const {InventoryStockPage} = require('../../pages/saas-dashboard/Inventory_StockPage');

let saasDashboard, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMovementPage, 
    managementInventoryStockOutPage, inventoryStockPage, env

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
    inventoryStockPage = saasDashboard.getInventoryStockPage();
    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Usability - Verified User fill stock out form for Barang Rusak atau Hilang (tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User click Kurangi Stok Then user see Kurangi Stok page with its default state.txt
    */
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // select category
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
});

test('Usability - Verified user add stock out ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User do stock out quantity with tanggal aktivitas is current date time from 1 master product non variant until success.txt
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User do stock out certain product non variatn that available in Tokopedia A. Validate stock out decrease in Stok Master, Toko Offline and Tokopedia A.txt
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User do stock out certain product non variant that available in Shopee A. Validate stock out decrease in Stok Master, Toko Offline and Shopee A.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221 // saas-3164
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutRusakDanHilang(product1,product2);
});

test('Usability - Verified user add stock out in Tokopedia A and Shopee A ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User do stock out certain product variant that available in Tokopedia A. Validate stock out decrease in Stok Master, Toko Offline and Tokopedia A.txt
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User do stock out certain product variant that available in Shopee A. Validate stock out decrease in Stok Master, Toko Offline and Shopee A.txt
    */
    const product1 = {name:'Auto Grouped With Varian', product_sku:'OTOTEST04', product_name: 'Auto Grouped With Varian', sku: 'OTOTEST04', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product
    await inventoryStockPage.selectFilterShop('Adii Shop', 'SellerAPI-SaaS Staging');
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock out product
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickKurangiStokButton();
    // access to stock out page
    await managementInventoryStockOutPage.validateStockOutInitialPage();
    await managementInventoryStockOutPage.validateProductAddedToProductList(product1);
});

test('Usability - User do stock out certain product non variant that available in Tiktok A. Validate stock out decrease in Stok Master, Toko Offline and Tiktok A ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/User do stock out certain product non variant that available in Tiktok A. Validate stock out decrease in Stok Master, Toko Offline and Tiktok A.txt
    */
    const product1 = {name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A', product_name: 'Auto botol minum plastik tiktok A', sku: 'SKU-TIKTOK-A', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product
    await inventoryStockPage.selectFilterShop('hypetest50');
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock out product
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickKurangiStokButton();
    // access to stock out page
    await managementInventoryStockOutPage.validateStockOutInitialPage();
    await managementInventoryStockOutPage.validateProductAddedToProductList(product1);
});

test('Usability - User do stock out certain product variant that available in Tiktok A. Validate stock out decrease in Stok Master, Toko Offline and Tiktok A ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/User do stock out certain product variant that available in Tiktok A. Validate stock out decrease in Stok Master, Toko Offline and Tiktok A.txt
    */
    const product1 = {name:'Auto Headphone Tiktok A With Variant', product_sku:'HH-TIKTOK-W1', product_name: 'Auto Headphone Tiktok A With Variant', sku: 'HH-TIKTOK-W1', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product
    await inventoryStockPage.selectFilterShop('hypetest50');
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock out product
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickKurangiStokButton();
    // access to stock out page
    await managementInventoryStockOutPage.validateStockOutInitialPage();
    await managementInventoryStockOutPage.validateProductAddedToProductList(product1);
});


test('Usability - Validate stock movement detail if there are stock movement (stock out) ( tags: @e2e_inventory_stock_out_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/Validate stock movement detail if there are stock out movement.txt
    */
    const product1 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',total_stock_out:'2',cost_price:'111',total_cost_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const movement_info = {category_activity:'', activity_date:'', saving_notes:'only for testing'};

    // saas-227
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutWithCostPriceRusakDanHilang(product1);
    // access stock movement
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.validateStockOutProductDamageAndLost(movement_info,product1);
    // validate summary
});

test('Usability - Validate user add and remove product for stock out( tags: @e2e_inventory_stock_out_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/Validate user add and remove product for stock out.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const new_product = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // select category
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // validate add product and remove product from popup modal
    await managementInventoryStockOutPage.stockOutAddAndRemoveProductFromPopup(new_product, product1, product2);
});

test('Usability - Validate stock out using product with variant( tags: @e2e_inventory_stock_out_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/User do stock out quantity with tanggal aktivitas is current date time from 1 master product have variant  stock until success.txt
    */
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-221
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // access to stock out product with variant
    await managementInventoryStockOutPage.stockOutProductWithVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Usability - Validate Stock out using bulk update( tags: @e2e_inventory_stock_out_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/Validate Stock out using bulk update.txt
    */
    const product1 = {product_name:'Auto basic stock 01',product_stock_out_stock:'2', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02',product_stock_out_stock:'2', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // add the product
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // change product stock using bulk update and validate
    await managementInventoryStockOutPage.validateProductStockBulkUpdate(product1, product2);
});

test('Usability - Validate Stock out using single update( tags: @e2e_inventory_stock_out_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
      - testcase/melaka/management-inventory/usability-stock-management/stock-out/Validate Stock out using single update.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product3 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221 // saas-3162 // saas-3164 // saas-3162 // saas-3164
    // login using verified user (connect to all MP)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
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

test('Usability - Verified User click pilih semua and reset button stock out ( tags: @e2e_inventory_stock_out_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/Verified User click pilih semua and reset button stock out.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-3163 // saas-3164
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // input stock in form
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // add the product
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // validate bulk update and reset checklist
    await managementInventoryStockOutPage.validateBulkUpdateAndReset();

});

test('Usability - Verified User bulk remove product for stock out( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-out/Verified User bulk remove product for stock out.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-3163 // saas-3164
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // input stock in form
    await managementInventoryStockOutPage.stockOutCategorySelectBarangRusak();
    // add the product
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
    // remove the product using bulk update
    await managementInventoryStockOutPage.validateRemoveBulkUpdate(product1, product2);
    // re-add product after delete the product , adjust touatomate SAAS-3910
    await managementInventoryStockOutPage.selectAndAddProductFromPopup(product1, product2);
});

test('Usability - Verified user Melaka market add stock out( tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/User do stock out certain product non variant that available in Melaka Market. Validate stock out decrease in Stok Master, Toko Offline, and Melaka Market.txt
    */
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product1 = {product_name:'auto melaka market 080501', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'auto melaka market 090501', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-221 // saas-3164
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // validate add stock out using category barang hilang atau rusak
    await managementInventoryStockOutPage.stockOutRusakDanHilang(product1,product2);
});

test('Usability - Validate user melaka market stock out using product with variant( tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/User do stock out certain product variant that available in Melaka Market. Validate stock out decrease in Stok Master, Toko Offline, and Melaka Market.txt
    */
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product = {product_name:'auto variant mm v080502', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-221
    // login using verified user (connect to melaka market)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    /// access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock out page
    await managementInventoryStockMovementPage.stockMovementClickStockOut();
    // access to stock out product with variant
    await managementInventoryStockOutPage.stockOutProductWithVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Usability - Verified user add stock out for Tiktok product, validate stock out form page ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page}) =>
{    
    const product1 = {product_name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // go to stock out form for selected product
    await inventoryStockPage.searchWithProductName(product1);
    await inventoryStockPage.goToStockOutFormPage();
    await managementInventoryStockOutPage.validateStockOutUsabilityInitialPage(product1);
});

test('Usability - Verified user do stock out to product that available in Tiktok A and Tiktok B. Validate stock out decrease in Stok Master, Toko Offline, Tiktok A, and Tiktok B ( tags: @melaka-usability-stock @tiktok-usability-stock-serial)', async ({page}) =>
{
    // product that connected to Tiktok A and Tiktok B
    const product = {product_name:'Auto Botol Minum Tiktok A and B', product_sku:'SKU-TIKTOK-AB', product_total_stock_out:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // validate and get stok master, stok offline, and stok Tiktok A before do stock out
    await inventoryStockPage.searchWithProductName(product);
    let initialStokMaster = await inventoryStockPage.getShopStockMasterList();
    let initialOfflineStok = await inventoryStockPage.getStokTokoOfflineValue();
    let initialTiktokStok = await inventoryStockPage.getStockTiktokList();
    // go to stock out form for selected product
    await inventoryStockPage.goToStockOutFormPage();
    // access to stock out page and do stock out
    await managementInventoryStockOutPage.stockOutUsability(product);
    // validate after do stock out
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.validateAfterStockOutTiktok(initialStokMaster, initialOfflineStok, initialTiktokStok);
});

test('Usability - Verified user do stock out certain product that has variant in Tiktok A. Validate stock out decrease in Stok Master, Toko Offline, Tiktok A ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page}) =>
{
        // product that connected to Tiktok A has variant
        const product = {product_name:'Auto Headphone Tiktok A With Variant', product_sku:'HH-TIKTOK-W1', product_total_stock_out:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
        const product_variant1 = {variant_name:'White', variant_sku:'HH-TIKTOK-W1', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
        const product_variant2 = {variant_name:'Black', variant_sku:'HH-TIKTOK-B1', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
        const numOfVariant = 2;

        await loginPage.loginWithPromotionAccount();
        // access to daftar produk page
        await homePage.goToInventoryManagementMenu();
        await homePage.goToStockSubmenu();
        // validate and get stok master, stok offline, and stok Tiktok A before do stock in
        await inventoryStockPage.searchWithProductName(product);
        let initialStokMaster = await inventoryStockPage.getShopStockMasterList();
        let initialOfflineStok = await inventoryStockPage.getStokTokoOfflineValue();
        let initialTiktokStok = await inventoryStockPage.getStockTiktokList();
        // go to stock in form page for selected product
        await inventoryStockPage.goToStockOutFormPage();
        // access to stock in page and do stock in
        await managementInventoryStockOutPage.stockOutWithVariantUsability(product, product_variant1, product_variant2);
        // validate after do stock in
        await inventoryStockPage.searchWithProductName(product);
        await inventoryStockPage.validateAfterStockOutTiktokWithVariant(initialStokMaster, initialOfflineStok, initialTiktokStok, numOfVariant);
});

test('Usability - User do stock out certain product that has variant in Tiktok A and Tiktok B. Validate stock out decrease in Stok Master, Toko Offline, Tiktok A, and Tiktok B ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page}) =>
{
        // product that connected to Tiktok A and Tiktok B
        const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
        const product = {product_name:'Auto kotak makan for tiktok a and tiktok b with variant', product_sku:'TIKTOK-BEKAL-AB-BLACK', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
        const product_variant1 = {variant_name:'Black', variant_sku:'TIKTOK-BEKAL-AB-BLACK', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
        const product_variant2 = {variant_name:'Red', variant_sku:'TIKTOK-BEKAL-AB-RED', variant_total_stock_out:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
        const numOfVariant = 2;

        await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
        // access to daftar produk page
        await homePage.goToInventoryManagementMenu();
        await homePage.goToStockSubmenu();
        // validate and get stok master, stok offline, and stok Tiktok A before do stock in
        await inventoryStockPage.searchWithProductName(product);
        let initialStokMaster = await inventoryStockPage.getShopStockMasterList();
        let initialOfflineStok = await inventoryStockPage.getStokTokoOfflineValue();
        let initialTiktokStok = await inventoryStockPage.getStockTiktokList();
        // go to stock in form page for selected product
        await inventoryStockPage.goToStockOutFormPage();
        // access to stock in page and do stock in
        await managementInventoryStockOutPage.stockOutWithVariantUsability(product, product_variant1, product_variant2);
        // validate after do stock in
        await inventoryStockPage.searchWithProductName(product);
        await inventoryStockPage.validateAfterStockOutTiktokWithVariant(initialStokMaster, initialOfflineStok, initialTiktokStok, numOfVariant);
});