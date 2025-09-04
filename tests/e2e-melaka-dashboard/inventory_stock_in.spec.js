const {test} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const randomizer = require('../../helper/randomizer_user_saas');
const {InventoryStockPage} = require('../../pages/saas-dashboard/Inventory_StockPage');

let saasDashboard, landingPage, editProfilePage, loginPage, editProfileChangeEmailPage, editProfileChangePasswordPage,
    homePage, productListPage, managementInventoryProductListPage, managementInventoryStockInPage, managementInventoryStockMovementPage, 
    managementInventoryStockMovementDetailsPage, inventoryStockPage, pointOfSalesProductListpage, env

// staging only
// flaky karena sopi ini kena pinalti
// usernya spesifik hanya untuk user ini aja
// serial
// dekstop only
// @e2e_inventory_stock_in_dekstop_staging_smoke_serial
// @e2e_inventory_stock_in_dekstop_staging_smoke_paralel

test.use({
    permissions: ['clipboard-read', 'clipboard-write']
});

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
    managementInventoryStockMovementPage = saasDashboard.getManagementInventoryStockMovementPage();
    managementInventoryStockMovementDetailsPage = saasDashboard.getManagementInventoryStockMovementDetailsPage();
    inventoryStockPage = saasDashboard.getInventoryStockPage();
    pointOfSalesProductListpage = saasDashboard.getPointOfSalesProductListPage();

    env = process.env.ENV;
    await loginPage.goToLoginPage();
});

test('Usability - Verified user add stock in validate stock in form page (tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User click Tambah Stok Baru Then user see Tambah Stok Baru page with its default state.txt
    */
    const product1 = {product_name:'only product tokped 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPageUsability();
    await managementInventoryStockInPage.validateStockInExpandUsability();
    await managementInventoryStockInPage.validateAddProductPopup(product1);
});

test('Usability - Verified user fill stock in form for pembelian only for Tokopedia and complete the stock in ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product non variant that available in Tokopedia A. Validate stock in increase in Stok Master, Toko Offline and Tokopedia A.txt
    */
    const product1 = {product_name:'only product tokped 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'only product tokped 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input as tokopedia
    await managementInventoryStockInPage.stockInChannelTokopediaUsability(product1, product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified user fill stock in form for pembelian only for Shopee and complete the stock in ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product non variant that available in Shopee A. Validate stock in increase in Stok Master, Toko Offline and Shopee A.txt
    */
    const product1 = {product_name:'only product shopee 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 05', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input as shopee
    await managementInventoryStockInPage.stockInChannelShopeeUsability(product1,product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Verified user fill stock in form for pembelian only for Tiktok & validate the result to the MP ( tags: @melaka-usability-stock )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product non variant that available in Tiktok A. Validate stock in increase in Stok Master, Toko Offline and Tiktok A.txt
    */
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input as tiktok
    await managementInventoryStockInPage.stockInChannelTiktokUsability(product1,product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified user fill stock in form for pembelian only for All channel and complete the stock in ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock )', async ({page})=>
{
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 03', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-193 saas-2289 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input as all active channel
    await managementInventoryStockInPage.stockInChannelAllChannelUsability(product1,product2);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified user fill stock in form for pembelian using product with variant only for Tokopedia & validate the result to the MP ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product variant that available in Tokopedia A. Validate stock in increase in Stok Master, Toko Offline and Tokopedia A.txt
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/When user do stock in and add product non problematic variant only then user don't see problematic variant banner and enabled simpan button.txt
    */
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input for tokopedia product with variant
    await managementInventoryStockInPage.stockInProductWithVariantTokopediaUsability(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified user fill stock in form for pembelian using product with variant only for Shopee & validate the result to the MP ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product variant that available in Shopee A. Validate stock in increase in Stok Master, Toko Offline and Shopee A.txt
    */
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input for shopee product with variant
    await managementInventoryStockInPage.stockInProductWithVariantShopeeUsability(product, product_variant1, product_variant2, product_variant3, product_variant4)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified user fill stock in form for pembelian using product with variant only for Tiktok & validate the result to the MP ( tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product variant that available in Tiktok A. Validate stock in increase in Stok Master, Toko Offline and Tiktok A.txt
    */
    const product1 = {product_name:'product A', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product1_variant1 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product1_variant2 = {variant_name:'variant A', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input for tiktok product with variant
    await managementInventoryStockInPage.stockInProductWithVariantTiktokUsability(...product)
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified user fill stock in form for pembelian using product with variant for all active channel & validate the result to the MP ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input for all active channel product with variant
    await managementInventoryStockInPage.stockInProductWithVariantAllChannelUsability(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // validate the changes in marketplace (masih cari tau bisa pake API atau cek dari webhook?)
});

test('Usability - Verified User select product for Pembelian ( tags: @melaka-usability-stock @nightly-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User select product for Pembelian.txt
    */
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2289
    // Go to login page from landing page
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1);
    // validate product added
    await managementInventoryStockInPage.validateProductAddedToProductList(product1);
});

test('Usability - Verified User select product again for Pembelian and verified on product list ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User select product for Pembelian and verified on product list.txt
    */
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2289
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add product 1
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1);
    // validate product added 1
    await managementInventoryStockInPage.validateProductAddedToProductList(product1);
    // validate delete product from product list
    await managementInventoryStockInPage.clickRemoveAddedProduct(product1);
    // add 2nd product and validate
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1,product2);
    // search on product list and validate
    await managementInventoryStockInPage.validateProductAddedToProductList(product1, product2);
});

test('Usability - Verified User search product on product list modal success and search failed ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User search product on product list modal.txt
    */
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2289
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // validate search product not found
    await managementInventoryStockInPage.validateSearchOnAddProductPopup(product1);
});

test('Usability - Verified User remove product through product list modal ( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User remove product through product list modal.txt
    */
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const new_product = {product_name:'Auto multi ended 03', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2289
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product and validate remove product from popup modal
    await managementInventoryStockInPage.addProductAndRemoveProductFromPopup(new_product, product1, product2);
});

test('Usability - Verified User remove variant from product through product list modal ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User remove variant from product through product list modal.txt
    */
    const product = {product_name:'Multi 2701', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-2289
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product with variant and then remove the variant from modal list
    await managementInventoryStockInPage.addProductAndRemoveVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Usability - Verified User only add 1 variant from product with variant in stockin form ( tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User only add 1 variant from in stock in form.txt
    */
    const product = {product_name:'Multi 2701', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_available_stock:'',variant_capital_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-2289
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // search product with variant, only add 1 variant
    await managementInventoryStockInPage.addProductWithVariantOnlyOneVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // validate product list, only one variant added
    await managementInventoryStockInPage.validateProductWithOnlyOneVariantAdded(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Usability - Verified User cancel stock in form ( tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User cancel stock in form.txt
    */
    // saas-193
    // login using verified user (have connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPageUsability();
    // validate click kembali page
    await managementInventoryStockInPage.clickBackButton();
    // validate back to product list page
    await managementInventoryProductListPage.validateProductListPageStaticText();
    // access stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    await managementInventoryStockInPage.validateStockInInitialPageUsability();
    // input some field
    await managementInventoryStockInPage.selectAndAddProductFromPopup(...product);
    // validate click batalkan button
    await managementInventoryStockInPage.clickCancelButton();
    // redirect to product list button
    await managementInventoryProductListPage.validateProductListPageStaticText();
});

test('Usability - Verified User trigger refresh button after fill stock in form ( tags: @melaka-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified trigger refresh button after fill stock in form.txt
    */
    // saas-193
    // login using verified user (have connection to any marketplace)
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInInitialPageUsability();
    // input some field
    await managementInventoryStockInPage.selectAndAddProductFromPopup(...product);
    // validate trigger refresh button
    await managementInventoryStockInPage.refreshStockInPage();
    // validate back to stock in initial page
    await managementInventoryStockInPage.validateStockInInitialPageUsability();
});

test('Usability - Verified User edit product stock and cost price for Pembelian using single setting ( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User only add 1 variant from in stock in form.txt
    */
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1,product2);
    // input single stock and harga modal
    await managementInventoryStockInPage.singleUpdateStockIn(product1,product2);
    // validate product in product list
    await managementInventoryStockInPage.validateProductAddedToProductList(product1,product2);
});

test('Usabillity - Verified User with product and variant edit stock and cost price for Pembelian using single setting ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User edit product with variant stock and cost price for Pembelian using single setting.txt
    */
    const product = {product_name:'Multi 2701', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductWithVariantFromPopup(product, product_variant1, product_variant2, product_variant3, product_variant4);
    // input single stock and harga modal and validate
    await managementInventoryStockInPage.singleUpdateProductWithVariantStockIn(product, product_variant1, product_variant2, product_variant3, product_variant4);
});

test('Usability - Verified User remove product for Pembelian from product list ( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User remove product for Pembelian from product list.txt
    */
    const product1 = {product_name:'Auto multi ended 01', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto multi ended 02', product_sku:'', product_available_stock:'',product_modal_price:'',product_total_modal_price:'0', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2290
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1,product2);
    // remove product from the list
    await managementInventoryStockInPage.validateRemoveProductFromList(product1,product2);
});

test('Usability - Verified User click pilih semua and reset button ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User click pilih semua and reset button.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2291
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // validate bulk update and reset checklist
    await managementInventoryStockInPage.validateBulkUpdateAndReset();

});

test('Usability - Verified User bulk remove product for Pembelian ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User bulk remove product for Pembelian.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2291
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // remove the product using bulk update
    await managementInventoryStockInPage.validateRemoveBulkUpdate(product1, product2);
});

test('Usability - Verified User bulk edit product cost price for Pembelian ( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-serial-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User bulk edit product cost price for Pembelian.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'120000', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'120000', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // saas-2291
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // change product cost using bulk update and validate
    await managementInventoryStockInPage.validateProductCostBulkUpdate(product1, product2)
});

test('Usability - Verified User bulk edit product stock for Pembelian ( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/Verified User bulk edit product stock for Pembelian.txt
    */
    const product1 = {product_name:'Auto basic stock 01', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:'3'}
    const product2 = {product_name:'Auto basic stock 02', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', product_stock_in_stock:'3'}

    // saas-2291
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input stock in form
    await managementInventoryStockInPage.stockInSelectPembelianUsability();
    // add the product
    await managementInventoryStockInPage.selectAndAddProductFromPopup(product1, product2);
    // change product stock using bulk update and validate
    await managementInventoryStockInPage.validateProductStockBulkUpdate(product1, product2);
});

test('Usability - Verified user fill stock in form for pembelian only for Melaka market and complete the stock in ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product non variant that available in Melaka Market. Validate stock in increase in Stok Master, Toko Offline and Melaka Market.txt
    */
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_B_PASSWORD']}
    const product1 = {product_name:'auto melaka market 080501', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}
    const product2 = {product_name:'auto melaka market 090501', product_sku:'', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // melaka market
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input as melaka market
    await managementInventoryStockInPage.stockInChannelMelakaMarketUsability(product1, product2);
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.stockMovementMMAccessStockInPembelian(product1, product2);
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    await managementInventoryStockMovementDetailsPage.validateMMDetailStockInProduct(product1, product2);
});

test('Usability - Verified user fill stock in form for pembelian using product with variant only for Melaka market & validate the result to the MP ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product variant that available in Melaka Market. Validate stock in increase in Stok Master, Toko Offline and Melaka Market.txt
    */
    const account = {email:process.env[env+'_SAAS_RESELLER_B_EMAIL'], password:process.env[env+'_SAAS_RESELLER_A_PASSWORD']}
    const product = {product_name:'auto variant mm v080502', product_sku:'', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'30000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'25000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant3 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'20000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant4 = {variant_name:'', variant_sku:'', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'15000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}

    // saas-193 saas-2292
    // login using verified user (no connection to any marketplace)
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // click lihat pemetaan stock
    await inventoryStockPage.clickLihatPergerakanStok();
    // access to stock in page
    await managementInventoryStockMovementPage.stockMovementClickStockIn();
    // input for melaka market product with variant
    await managementInventoryStockInPage.stockInProductWithVariantMelakaMarket(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await managementInventoryStockMovementPage.stockMovementMMAccessStockInPembelianVariant(product, product_variant1, product_variant2, product_variant3, product_variant4);
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    //await managementInventoryStockMovementDetailsPage.validateDetailMMStockInVariantProduct(movement_info, product, product_variant1, product_variant2);
});

test('Usability - User do stock in certain product that available in Shopee A and Shopee B. Validate stock in increase in Stok Master, Toko Offline, Shopee A and Shopee B ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product that available in Shopee A and Shopee B. Validate stock in increase in Stok Master, Toko Offline, Shopee A and Shopee B.txt
    */
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product1 = {name:'Auto Botol Hype11 Hype19', sku:'auto-botol-hype11-hype19', product_name:'Auto Botol Hype11 Hype19', product_sku:'auto-botol-hype11-hype19', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // login using verified user
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock in product
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickTambahStokBaruButton();
    // do stock in process until success
    await managementInventoryStockInPage.singleUpdateStockIn(product1)
    await managementInventoryStockInPage.saveStockIn();
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.stockMovementAccessStockInPembelian(product1);
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    await managementInventoryStockMovementDetailsPage.validateDetailStockInProduct(product1);
});

test('Usability - User do stock in certain product that available in Tiktok A and Tiktok B. Validate stock in increase in Stok Master, Toko Offline, Tiktok A and Tiktok B ( tags: @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product that available in Tiktok A and Tiktok B. Validate stock in increase in Stok Master, Toko Offline, Tiktok A and Tiktok B.txt
    */
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product1 = {name:'Auto Botol Minum Tiktok A and B', sku:'SKU-TIKTOK-AB', product_name:'Auto Botol Minum Tiktok A and B', product_sku:'SKU-TIKTOK-AB', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // login using verified user
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock in product
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickTambahStokBaruButton();
    // do stock in process until success
    await managementInventoryStockInPage.singleUpdateStockIn(product1)
    await managementInventoryStockInPage.saveStockIn();
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.stockMovementAccessStockInPembelian(product1);
    await managementInventoryStockMovementPage.stockMovementClickLihatDetail();
    await managementInventoryStockMovementDetailsPage.validateDetailStockInProduct(product1);
});

test('[defect] SAAS-10513 Usability - When user do stock in and add product problematic variant only then user see problematic variant banner and disabled simpan button ( tags: @melaka-usability-stock @nightly-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/When user do stock in and add product problematic variant only then user see problematic variant banner and disabled simpan button.txt
    */
    const product1 = {name:'Bochi with variant', sku:'BOC-Z-36210', product_name:'Bochi with variant', product_sku:'BOC-Z-36210', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    // login using verified user
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // search product
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock in product
    await inventoryStockPage.validatePilihButtonDisabled();
});

test('Usability - User set filter problematic stock and select problematic stock product non variant to be fixed via stock in ( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_paralel @melaka-usability-stock @nightly-usability-stock @smoke-usability-stock)', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User set filter problematic stock and select problematic stock product non variant to be fixed via stock in.txt
    */
    const product1 = {name:'300801 botol minum plastik updated', sku:'300-Z-89342', product_name:'300801 botol minum plastik updated', product_sku:'300-Z-89342', product_total_modal_price:'0'}

    // login using verified user
    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // filter by problematic stock
    await inventoryStockPage.clickProblematicStockButton();
    await inventoryStockPage.validateProblematicStockFilter();
    // search product
    await inventoryStockPage.searchExactProductName(product1);
    await inventoryStockPage.validateProductName(product1);
    // select stock in product
    await inventoryStockPage.clickPilihButton();
    await inventoryStockPage.clickTambahStokBaruButton();
    // validate added product problematic stock is added
    await managementInventoryStockInPage.validateProductAddedToProductList(product1);
});
test('Usability - Verified user add stock in for Tiktok product, validate stock in form page ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page})=>
{
    /* Test Cases Link :
        - testcase/melaka/stock-management-list/User click Tambah Stok Baru Then user see Tambah Stok Baru page with its default state.txt
    */
    const product1 = {product_name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A', product_available_stock:'',product_capital_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:''}

    await loginPage.loginWithPromotionAccount();
    // access to daftar produk page
    await homePage.goToInventoryManagementMenu();
    await homePage.goToStockSubmenu();
    // go to stock in form for selected product
    await inventoryStockPage.searchWithProductName(product1);
    await inventoryStockPage.goToStockInFormPage();
    // validate stock in page
    await managementInventoryStockInPage.validateStockInUsabilityInitialPage(product1);
});

test('Usability - Verified user do stock in to product that available in Tiktok A. Validate stock in increase in Stok Master, Toko Offline and Tiktok A ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page}) =>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/user do stock in to product that available in Tiktok A. Validate stock in increase in Stok Master, Toko Offline and Tiktok A.txt
    */
    
    // product that connected to Tiktok A
    const product = {product_name:'Auto botol minum plastik tiktok A', product_sku:'SKU-TIKTOK-A', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}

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
    await inventoryStockPage.goToStockInFormPage();
    // access to stock in page and do stock in
    await managementInventoryStockInPage.stockInUsability(product);
    // validate after do stock in
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.validateAfterStockInTiktok(initialStokMaster, initialOfflineStok, initialTiktokStok);
});

test('Usability - Verified user do stock in certain product that has variant in Tiktok A. Validate stock in increase in Stok Master, Toko Offline, Tiktok A ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page}) =>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/user do stock in certain product that has variant in Tiktok A. Validate stock in increase in Stok Master, Toko Offline, Tiktok A.txt
    */    
    
    // product that connected to Tiktok A has variant
        const product = {product_name:'Auto Headphone Tiktok A With Variant', product_sku:'HH-TIKTOK-W1', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
        const product_variant1 = {variant_name:'White', variant_sku:'HH-TIKTOK-W1', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
        const product_variant2 = {variant_name:'Black', variant_sku:'HH-TIKTOK-B1', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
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
        await inventoryStockPage.goToStockInFormPage();
        // access to stock in page and do stock in
        await managementInventoryStockInPage.stockInProductUsabilityWithVariant(product, product_variant1, product_variant2);
        // validate after do stock in
        await inventoryStockPage.searchWithProductName(product);
        await inventoryStockPage.validateAfterStockInTiktokWithVariant(initialStokMaster, initialOfflineStok, initialTiktokStok, numOfVariant);
});

test('User do stock in certain product that has variant in Tiktok A and Tiktok B. Validate stock in increase in Stok Master, Toko Offline, Tiktok A, and Tiktok B ( tags: @melaka-usability-stock @tiktok-usability-stock-serial )', async ({page}) =>
{
    /* Test Cases Link :
        - testcase/melaka/management-inventory/usability-stock-management/stock-in/User do stock in certain product that has variant in Tiktok A and Tiktok B. Validate stock in increase in Stok Master, Toko Offline, Tiktok A, and Tiktok B.txt
    */      
    
    // product that connected to Tiktok A and Tiktok B
    const account = {email:process.env[env+'_SAAS_MULTI_ACCOUNT_EMAIL'], password:process.env[env+'_SAAS_MULTI_ACCOUNT_PASSWORD']}
    const product = {product_name:'Auto kotak makan for tiktok a and tiktok b with variant', product_sku:'TIKTOK-BEKAL-AB-BLACK', product_total_stock_in:'', product_available_stock:'', product_modal_price:'', product_total_modal_price:'', product_latest_stock_in_date:'', product_latest_stock_out_date:'', variant: []}
    const product_variant1 = {variant_name:'Black', variant_sku:'TIKTOK-BEKAL-AB-BLACK', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
    const product_variant2 = {variant_name:'Red', variant_sku:'TIKTOK-BEKAL-AB-RED', variant_total_stock_in:'2', variant_available_stock:'', variant_modal_price:'10000', variant_total_modal_price:'', variant_latest_stock_in_date:'', variant_latest_stock_out_date:''}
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
    await inventoryStockPage.goToStockInFormPage();
    // access to stock in page and do stock in
    await managementInventoryStockInPage.stockInProductUsabilityWithVariant(product, product_variant1, product_variant2);
    // validate after do stock in
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.validateAfterStockInTiktokWithVariant(initialStokMaster, initialOfflineStok, initialTiktokStok, numOfVariant);
});

//STOCK IN FOR POS - STAGING
test('User do product stock in for POS staging( tags: @e2e_inventory_stock_in_dekstop_staging_smoke_serial @stg-stock-in-pos)', async ({page})=>{
    const account = {email:process.env[env+'_SAAS_POS_1_EMAIL'], password:process.env[env+'_SAAS_POS_1_PASSWORD']};
    const open_cashier_balance = '1000'
    const Product = {name:'Pisau Dapur'}
    const product = {product_name:'Pisau Dapur', product_stock: ''}
    const stock_movement_data = {nomor_order: 'test123', dari: 'hypefast', kepada: 'brand automation', catatan: 'automation test stock in', stock_in: '10'}
    const POS_url = {url:'https://pos.staging.melaka.io/'}

    // Go to login page
    await loginPage.goToPosLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);

    await pointOfSalesProductListpage.searchProductPos(Product);
    await pointOfSalesProductListpage.cashierValidateProductStockBeforeStockChange(product);
    await homePage.goToStockURL();
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.goToStockInFormPage();
    await inventoryStockPage.userFillNomorOrderField(stock_movement_data);
    await inventoryStockPage.userFillDariField(stock_movement_data);
    await inventoryStockPage.userFillKepadaField(stock_movement_data);
    await inventoryStockPage.userFillCatatanField(stock_movement_data);
    await inventoryStockPage.userFillStockIn(stock_movement_data);
    await managementInventoryStockInPage.saveStockIn();
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.validateStockInPembelianData(product, stock_movement_data);

    await homePage.userGoToPOS(POS_url);
    await pointOfSalesProductListpage.searchProductPos (Product)
    await pointOfSalesProductListpage.cashierValidateProductStockAfterStockIn(product, stock_movement_data)
});

//STOCK IN FOR POS - PRODUCTION
test('User do product stock in for POS production ( tags: @e2e_inventory_stock_in_dekstop_production @production-stock-in-pos)', async ({page})=>{
    const account = {email:'zurasyarifah@gmail.com', password:'zuratesting123!'};
    const open_cashier_balance = '1000'
    const Product = {name:'Armor Berlian'}
    const product = {product_name:'Armor Berlian', product_stock: ''}
    const stock_movement_data = {nomor_order: 'test123', dari: 'hypefast', kepada: 'brand automation', catatan: 'automation test stock in', stock_in: '5'}
    const POS_url = {url:'https://pos.melaka.app/'}

    // Go to login page
    await loginPage.goToPosproductionLoginPage();
    // Login to POS
    await loginPage.loginWithValidEmailToPos(account.email, account.password);
    // Open cashier menu
    await pointOfSalesProductListpage.openCashier(open_cashier_balance);

    await pointOfSalesProductListpage.searchProductPos(Product);
    await pointOfSalesProductListpage.cashierValidateProductStockBeforeStockChange(product);
    await homePage.goToStockURL();
    await inventoryStockPage.searchWithProductName(product);
    await inventoryStockPage.goToStockInFormPage();
    await inventoryStockPage.userFillNomorOrderField(stock_movement_data);
    await inventoryStockPage.userFillDariField(stock_movement_data);
    await inventoryStockPage.userFillKepadaField(stock_movement_data);
    await inventoryStockPage.userFillCatatanField(stock_movement_data);
    await inventoryStockPage.userFillStockIn(stock_movement_data);
    await managementInventoryStockInPage.saveStockIn();
    await inventoryStockPage.clickLihatPergerakanStok();
    await managementInventoryStockMovementPage.validateStockInPembelianData(product, stock_movement_data);

    await homePage.userGoToPOS(POS_url);
    await pointOfSalesProductListpage.searchProductPos (Product)
    await pointOfSalesProductListpage.cashierValidateProductStockAfterStockIn(product, stock_movement_data)
});