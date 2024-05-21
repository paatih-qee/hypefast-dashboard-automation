const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas');
const { MyBalancePage } = require('../../pages/saas-dashboard/MyBalancePage');

let apiContext2, login2, catalog, myBalancePage
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage, env

test.describe.configure({ mode: 'parallel' });

//serial
//staging only
//dekstop only
//flakyless
//@e2e-catalog-promotion-create-dekstop-staging-serial
// per tanggal 23 feb 2024, ini belum ada update buat milih katalok yang di spit katalok b2b atau b2c
// kalo PRD Service Fee based on Payment Method akan naik, harus di tambahin atau update buat bikin b2c atau b2b

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    melakaCatalogPromotionPage = saaSDashboard.getMelakaCatalogPromotionPage();
    melakaCatalogPromotionCreatePage = saaSDashboard.getMelakaCatalogPromotionCreatePage();
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    myBalancePage = saaSDashboard.getMyBalancePage();
    env = process.env.ENV;
});

test('Validate minimum & maximum catalog name character ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_name = 'catalog promotion for casing xiaomi mi 91'
    const expected_catalog_name = 'catalog promotion for casing xiaomi mi 9'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.validateMinAndMaxCatalogNameChar(catalog_name, expected_catalog_name);
});

test('Validate empty stock label on master sku popup ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {product_name:'Auto Tokped Single No Varian'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.checkEmptyStockLabelOnMasterSkuPopup(product);
});

test('Validate user redirect to melaka promotion catalog list after click back button from create page ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Click back button from create catalog page
    await melakaCatalogPromotionCreatePage.clickBackButtonFromCreateCatalogPage();
    // Assert promotion catalog list page
    await melakaCatalogPromotionPage.assertTitleCatalogListPage();
});

test('Validate user not found state when search product ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Input catalog Name
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Click add product sky button
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    // Validate user not found state when search product
    await melakaCatalogPromotionCreatePage.validateSearchNotFoundState();
});

test('Validate user can search by product name ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'Rp 100.000', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'Rp 9.000', quantity:'2'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
});

test('Validate user can delete product or variant selected from Daftar SKU Produk section ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'Rp 100.000', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'Rp 9.000', quantity:'2'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    // Delete product from Daftar SKU Produk section
    await melakaCatalogPromotionCreatePage.deleteProductFromListSkuProductSection();
});

test('Validate choose master SKU popup list when melaka account not connect to any marketplace and there is no master product yet ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG7'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG7']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButtonAndDismissTncPopup();
    // Input catalog Name
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Click add product sky button
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    // Validate user not found state when search product
    await melakaCatalogPromotionCreatePage.validateThereIsNoProductAppearedOnTheListPopup();
});

test('Validate open catalog link using invalid url ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:'https://staging.melaka.io/catalog/aaa-catalog-checkout-validation'}

    // Open catalog buyer page with invalid url
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate 404 header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validatePageNotFound()
});

test('Create catalog product no variant with pickup online shipment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:'',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)'}
    const store_name = 'Catalog DS Satu'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'Rp 100.000', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'Rp 9.000', quantity:'2'};
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Pickup');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with pickup online shipment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}
    const shipping_provider = ['Sicepat Express','J&T Express','Anteraja','JNE Express'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Pickup');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with drop-off online shipment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:'',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)'}
    const store_name = 'Catalog DS Satu'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'Rp 100.000', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'Rp 9.000', quantity:'2'};
    const shipping_provider = ['Ninja Xpress','JET Express','Sentral Cargo','SAP Express'];

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Drop-off');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with drop-off online shipment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Drop-off');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment and cash payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-2-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4',shipping:'Dengan Pengiriman', payment:'Pembayaran Manual (Tunai)'}
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai']);
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment and bank transfer payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-2-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Bank Transfer']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment and bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-2-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment and cash & bank transfer payment ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment and cash & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment and bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with manual shipment and cash, bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-2-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with manual shipment and cash, bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-2-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS2_USERNAME'], password:process.env[env+'_CATALOG_DS2_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Dua'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-47384', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-71698', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-91246', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68461', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with manual shipment with shipping fee and shipping notes ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}
    const fee = '10000'
    const notes = 'Pengiriman menggunakan JNE'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment']);
    // Input shipping fee
    await melakaCatalogPromotionCreatePage.inputShippingFee(fee);
    // Input shipping notes
    await melakaCatalogPromotionCreatePage.inputShippingFee(notes);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with no shipment and cash payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-3-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with no shipment and bank transfer payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-3-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Bank Transfer']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with no shipment and bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-3-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with no shipment and cash & bank transfer payment ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with no shipment and cash & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with no shipment and bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with no shipment and cash, bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-3-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with no shipment and cash, bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-3-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with all custom shipment and cash payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with all custom shipment and bank transfer payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Bank Transfer']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with all custom shipment and bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with all custom shipment and cash & bank transfer payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with all custom shipment and cash & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with all custom shipment and bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with all custom shipment and cash, bank transfer & bayar tempo payment ( tags: @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_DS1_USERNAME'], password:process.env[env+'_CATALOG_DS1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Catalog DS Satu'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-65246', product_price:'Rp 500.000', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-51571', product_price:'Rp 500.000', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-31761', product_price:'Rp 25.000', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-37741', product_price:'Rp 25.000', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Bank Transfer','Pembayaran Tempo']);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant , non varian, and collection with all custom shipment and cash, bank transfer & bayar tempo payment ( tags: @kat2 @e2e-catalog-promotion-create-dekstop-staging-serial @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    console.log("jangan lupa update nanti step buat create ini b2b atau b2c");
    const account = {email:'catalogcollectiondev@mail.com', password:'Testingdev123!'}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const product = {product_name:'silent block', product_parent:'mounting', collection:'CVT Part' }
    const collection_data = {totalProductCollection1:''}
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.selectManualPaymentOptions(['Tunai','Pembayaran Tempo']);

    await melakaCatalogPromotionCreatePage.chooseStockAvailableTogleOn();
    await melakaCatalogPromotionCreatePage.chooseStockNotZeroTogleOn();
    await melakaCatalogPromotionCreatePage.chooseViewSkuTogleOn();

    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.chooseProductNonVarianinPopupAddProduct(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();

    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.chooseProductWithVarianinPopupAddProduct(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();

    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.chooseCollectioninPopupAddProduct(product, collection_data);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductList(product, collection_data);

    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();


   // await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    //await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    //await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    //await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    //await melakaCatalogPromotionPage.clickEditCataloglButton();
    // Validate catalog detail
    ///await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate Create catalog when seller has no bank account ( tags: @kat1 @e2e-catalog-promotion-create-dekstop-staging-serial @melaka-catalog-ds-nigtly @melaka-smoke-test-parallel-new-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_BANK_USERNAME'], password:process.env[env+'_NO_BANK_PASSWORD']}
    const catalog_name = await randomizer.RandomCatalogName()

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.validateBankTransferIsUnavailable();
    await melakaCatalogPromotionCreatePage.clickHubungkanAkunBankSekarang();
    await myBalancePage.validateNoBankAccount();
});

test('Create catalog when seller has unverified bank account ( tags: @melaka-catalog-ds-nigtly @melaka-smoke-test-parallel-new-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_NO_SEGMENT_EMAIL'], password:process.env[env+'_NO_SEGMENT_PASSWORD']};
    const catalog_name = await randomizer.RandomCatalogName()
    const bank_account = {number:'8888098765111', bank:'Allo Bank Indonesia (formerly Bank Harda Internasional)', name:'Testing Account'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Custom');
    await melakaCatalogPromotionCreatePage.selectManualShipmentOptions(['Manual Shipment','No Shipment']);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectManualPayment();
    await melakaCatalogPromotionCreatePage.validateBankTransferIsUnavailable();
    await melakaCatalogPromotionCreatePage.clickHubungkanAkunBankSekarang();
    await myBalancePage.validateUnconfirmedBankAccount(bank_account);
});

test('Validate user can choose and create product that have 0 stock ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const store_name = 'Account B'
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:''}
    const product = {product_name:'Kupon Timezone', product_sku:'KUP-Z-15488'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductZeroStockFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Assert label empty stock in catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateEmptyStockLabelInCatalogBuyerPage();
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate user can choose and create product that have less than 5 stock ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const store_name = 'Promotion Catalog 1'
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }
    const product = {product_name:'Testing Product for Stock less than 5', product_variant:'Testing Product for Stock less than 5', product_sku:'TES-Z-73653', quantity:'4'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Copy catalog link via api
    apiContext2 = await request.newContext();
    login2 = new SaasAPIBase(apiContext2);
    catalog = new CatalogAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Assert label almost empty stock in catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateAlmostEmptyStockLabelInCatalogBuyerPage();
    // Assert increase button will be disable when the quantity product selected same with total product
    await melakaCatalogPromotionBuyerPage.addQuantityProductUntilSameWithTotalProduct(await product.quantity);
    // Assert checkout button will be enable when product selected more than 1
    await melakaCatalogPromotionBuyerPage.validateCheckoutButtonIsEnable(await product.quantity)
    // Assert decrease button will be disable when the quantity product selected same with total product
    await melakaCatalogPromotionBuyerPage.decreaseQuantityProductUntilTotalProductIsEmpty(await product.quantity);
    // Assert checkout button will be disable when product selected equal 0
    await melakaCatalogPromotionBuyerPage.validateCheckoutButtonIsDisable('0')
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate default catalog buyer page ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }
    const store_name = 'Toko Account B'
    const product = {product_name:'new bola 2503',product_variant:'new bola 2503', product_sku:'', product_price:'60.000', quantity:'1'};
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Drop-off');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Copy catalog link via api
    var apiContext3 = await request.newContext();
    var login3 = new SaasAPIBase(apiContext3);
    var catalog = new CatalogAPI(apiContext3);
    const cookies = await login3.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate default catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsNotDisplayedInProductList(product.product_sku, product.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsNotDisplayedInProductList(product.stock);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Delete catalog from catalog list ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'Rp 100.000', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'Rp 9.000', quantity:'2'};
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Drop-off');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate user can not open catalog buyer when catalog is inactive and deleted ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:''}
    const store_name = 'Account B'
    const product = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online')
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Copy catalog link via api
    var apiContext2 = await request.newContext();
    var login2 = new SaasAPIBase(apiContext2);
    var catalog = new CatalogAPI(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate default catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Go to login page
    await loginPage.goToLoginPage();
    // Access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Turn off the toggle catalog
    await melakaCatalogPromotionPage.settingToggleCatalog('Off', catalog_data);
    // Assert copy link button after status catalog is inactive
    await melakaCatalogPromotionPage.assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive('Inactive');
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Assert catalog page is 404 when the catalog status is inactive
    await melakaCatalogPromotionBuyerPage.validateCatalogPageNotFound();
    // Go to login page
    await loginPage.goToLoginPage();
    // Access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Turn off the toggle catalog
    await melakaCatalogPromotionPage.settingToggleCatalog('On', catalog_data);
    // Assert copy link button after status catalog is inactive
    await melakaCatalogPromotionPage.assertCatalogCardWhenTheStatusCatalogIsActiveOrInactive('Active');
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate default catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Go to login page
    await loginPage.goToLoginPage();
    // Access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Assert catalog page is 404 when the catalog status is inactive
    await melakaCatalogPromotionBuyerPage.validateCatalogPageNotFound();
});

test('Validate seller create catalog with activate Kode SKU and Stock toggle ( tags: @catalog-support-r1 @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    console.log("jangan lupa update pilihan kataloknya b2b atau b2c");
    const account = {email:process.env[env+'_CATALOG_SALES_1_EMAIL'], password:process.env[env+'_CATALOG_SALES_1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', total_product:'2' ,url:'',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)'}
    const store_name = 'Duckbill Fashion Store'
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000'};
    const product_parent_1 = {product_name:'Duckbill Hat', product_variant:'Duckbill Hat', product_sku:'DUC-Z-04257', product_price:'100000', quantity:'2', stock:'1000'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Pickup');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Setting SKU and Stock
    await melakaCatalogPromotionCreatePage.validateDefaultToggleSetting();
    await melakaCatalogPromotionCreatePage.setSKUIdToggle('active');
    await melakaCatalogPromotionCreatePage.setStockToggle('active');
    await melakaCatalogPromotionCreatePage.setProtectedCatalogToggle('inactive');
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.addProductFromChooseMasterSKUPopup(product_parent_1, product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_parent_1, product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // filter catalog by API
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_product);
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsDisplayedInProductList(product_parent_1.stock);
    // Validate product variant with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductVariantList(product_parent_2)
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate seller create catalog with inctivate Kode SKU and Stock toggle ( tags: @catalog-support-r1 @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_SALES_1_EMAIL'], password:process.env[env+'_CATALOG_SALES_1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', total_product:'2' ,url:'',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)'}
    const store_name = 'Duckbill Fashion Store'
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000'};
    const product_parent_1 = {product_name:'Duckbill Hat', product_variant:'Duckbill Hat', product_sku:'DUC-Z-04257', product_price:'100000', quantity:'2', stock:'1000'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Pickup');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Setting SKU and Stock
    await melakaCatalogPromotionCreatePage.validateDefaultToggleSetting();
    await melakaCatalogPromotionCreatePage.setSKUIdToggle('inactive');
    await melakaCatalogPromotionCreatePage.setStockToggle('inactive');
    await melakaCatalogPromotionCreatePage.setProtectedCatalogToggle('inactive');
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.addProductFromChooseMasterSKUPopup(product_parent_1, product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_parent_1, product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // filter catalog by API
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_product);
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsNotDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsNotDisplayedInProductList(product_parent_1.stock);
    // Validate product variant with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductVariantList('Invisible', product_parent_2)
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate seller create protected catalog ( tags:  @catalog-support-r1 @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    console.log("jangan lupa update pilih b2b atau b2c");
    const account = {email:process.env[env+'_CATALOG_SALES_1_EMAIL'], password:process.env[env+'_CATALOG_SALES_1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', total_product:'2' ,url:'',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)'}
    const store_name = 'Duckbill Fashion Store'
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000'};
    const product_parent_1 = {product_name:'Duckbill Hat', product_variant:'Duckbill Hat', product_sku:'DUC-Z-04257', product_price:'100000', quantity:'2', stock:'1000'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};
    const shipping_provider = 'Pilih Semua'
    const access_code = 'CatalogTest123!'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Pickup');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Setting SKU and Stock
    await melakaCatalogPromotionCreatePage.validateDefaultToggleSetting();
    await melakaCatalogPromotionCreatePage.setSKUIdToggle('active');
    await melakaCatalogPromotionCreatePage.setStockToggle('active');
    await melakaCatalogPromotionCreatePage.setProtectedCatalogToggle('active');
    await melakaCatalogPromotionCreatePage.inputAccessCode(access_code);
    // Select product
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.addProductFromChooseMasterSKUPopup(product_parent_1, product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_parent_1, product_variant_parent_2_1, product_variant_parent_2_2, product_variant_parent_2_3);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // filter catalog by API
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    // Validate access code
    await melakaCatalogPromotionBuyerPage.validateExclusiveCatalog();
    await melakaCatalogPromotionBuyerPage.openExclusiveCatalogWithAccessCode(access_code);
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_product);
    // Validate product with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(product_parent_1, product_parent_2);
    await melakaCatalogPromotionBuyerPage.validateSKUIdIsDisplayedInProductList(product_parent_1.product_sku, product_parent_2.product_sku);
    await melakaCatalogPromotionBuyerPage.validateStockIsDisplayedInProductList(product_parent_1.stock);
    // Validate product variant with SKU ID and Stock Displayed
    await melakaCatalogPromotionBuyerPage.validateCatalogProductVariantList(product_parent_2)
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate default create catalog settings ( tags: @catalog-support-r1 @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    const account = {email:process.env[env+'_CATALOG_SALES_1_EMAIL'], password:process.env[env+'_CATALOG_SALES_1_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', total_product:'2' ,url:'',shipping:'Pengiriman Online (Tracking Otomatis)',payment:'Pembayaran Online (Verifikasi Otomatis)'}
    const store_name = 'Duckbill Fashion Store'
    const product_variant_parent_2_1 = {product_name:'Duckbill Shoes X Adidas', product_variant:'38', product_sku:'DUC-3-32208', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_2= {product_name:'Duckbill Shoes X Adidas', product_variant:'39', product_sku:'DUC-3-23886', product_price:'250000', quantity:'2', stock:'1000'};
    const product_variant_parent_2_3= {product_name:'Duckbill Shoes X Adidas', product_variant:'40', product_sku:'DUC-4-17477', product_price:'250000', quantity:'2', stock:'1000'};
    const product_parent_1 = {product_name:'Duckbill Hat', product_variant:'Duckbill Hat', product_sku:'DUC-Z-04257', product_price:'100000', quantity:'2', stock:'1000'};
    const product_parent_2 = {product_name:'Duckbill Shoes X Adidas', product_sku:'DUC-Z-73801', product_price:'range-price', min_product_price:'250000', max_product_price:'250000', quantity:'2', stock:'1000', variants:[product_variant_parent_2_1,product_variant_parent_2_2,product_variant_parent_2_3]};
    const shipping_provider = 'Pilih Semua'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Select shipment and payment
    // Select shipment method
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
    await melakaCatalogPromotionCreatePage.selectPackageHandoverOption('Pickup');
    await melakaCatalogPromotionCreatePage.selectShippingProviderOption(shipping_provider);
    // Select payment method
    await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    // Setting SKU and Stock
    await melakaCatalogPromotionCreatePage.validateDefaultToggleSetting();
    await melakaCatalogPromotionCreatePage.setSKUIdToggle('active');
    await melakaCatalogPromotionCreatePage.setStockToggle('active');
    await melakaCatalogPromotionCreatePage.validateChangeAndReloadCreateCatalog();
    // Setting Toggle
    await melakaCatalogPromotionCreatePage.validateDefaultToggleSetting();
    await melakaCatalogPromotionCreatePage.setSKUIdToggle('active');
    await melakaCatalogPromotionCreatePage.setStockToggle('active');
    // await melakaCatalogPromotionCreatePage.setProtectedCatalogToggle(access_code,'active');
    await melakaCatalogPromotionCreatePage.clickBackButtonFromCreateCatalogPage();
});
