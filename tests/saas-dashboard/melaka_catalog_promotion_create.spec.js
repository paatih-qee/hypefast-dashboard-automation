const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas');

let apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage, env

test.describe.configure({ mode: 'parallel' });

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
    env = process.env.ENV;
});

test('Validate minimum & maximum catalog name character ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_name = 'catalog promotion for casing xiaomi mi 91'
    const expected_catalog_name = 'catalog promotion for casing xiaomi mi 9'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.validateMinAndMaxCatalogNameChar(catalog_name, expected_catalog_name);
});

test('Validate disclaimer popup create catalog when there is no catalog yet ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG3'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_name = 'catalog promotion for casing xiaomi mi 91'
    const expected_catalog_name = 'catalog promotion for casing xiaomi mi 9'

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate disclaimer popup create catalog when there is no catalog yet
    await melakaCatalogPromotionPage.validateDisclaimerPopupCreatecatalog();
});

test('Save catalog button validation ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product_1 = {product_name:'Auto multi ended 03', product_sku:'AME03'}
    const product_2 = {product_name:'Ini Produk Untuk Test', product_sku:'SKUKKAA'}


    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.checkSaveCatalogValidation(catalog_name, product_1, product_2);
});

test('Validate empty stock label on master sku popup ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const product = {product_name:'Auto Tokped Single No Varian'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate minimum & maximum catalog name character
    await melakaCatalogPromotionCreatePage.checkEmptyStockLabelOnMasterSkuPopup(product);
});

test('Create catalog product no variant without discount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant without discount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate user can choose and create product that have 0 stock ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const store_name = 'Account B'
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:''}
    const product = {product_name:'Kupon Timezone', product_sku:'KUP-Z-15488'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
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
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate user can choose and create product that have less than 5 stock ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const store_name = 'Account Testing Promotion Catalog 1'
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }
    const product = {product_name:'Testing Product for Stock less than 5', product_variant:'Testing Product for Stock less than 5', product_sku:'TES-Z-73653', quantity:'4'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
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
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate user redirect to melaka promotion catalog list after click back button from create page ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Click back button from create catalog page
    await melakaCatalogPromotionCreatePage.clickBackButtonFromCreateCatalogPage();
    // Assert promotion catalog list page
    await melakaCatalogPromotionPage.assertTitleCatalogListPage();
});

test('Validate default catalog buyer page ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }
    const store_name = 'Account B'
    const product = {product_name:'new bola 2503',product_variant:'new bola 2503', product_sku:'', product_price:'', quantity:'1'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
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
    // Validate default product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Delete catalog from catalog list ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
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

test('Validate user not found state when search product ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Input catalog Name
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Click add product sky button
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    // Validate user not found state when search product
    await melakaCatalogPromotionCreatePage.validateSearchNotFoundState();
});

test('Validate user can search by product name ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
});

test('Validate user can delete product or variant selected from Daftar SKU Produk section ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }
    const product_1 = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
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

test('Validate SKU value label is strip when there is no SKU value ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' }

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    // Search product that no have sku
    await melakaCatalogPromotionCreatePage.searchProductThatNoHaveSku();
});

test('Validate choose master SKU popup list when melaka account not connect to any marketplace and there is no master product yet ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG7'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG7']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButtonAndDismissTncPopup();
    // Input catalog Name
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    // Click add product sky button
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    // Validate user not found state when search product
    await melakaCatalogPromotionCreatePage.validateThereIsNoProductAppearedOnTheListPopup();
});

test('Validate open catalog link using invalid url ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:'https://staging.melaka.io/catalog/aaa-catalog-checkout-validation'}

    // Open catalog buyer page with invalid url
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate 404 header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validatePageNotFound()
});

test('Validate all discount field validation ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-non-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const discount_by_fixed_amount_1 = {nominal:'1000', minimum_purchase:'10'}
    const discount_by_fixed_amount_2 = {nominal:'2000', minimum_purchase:'20'}
    const discount_by_fixed_amount_3 = {nominal:'3000', minimum_purchase:'30'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Validate all discount field validation
    await melakaCatalogPromotionCreatePage.validateAllDiscountFieldValidation(discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3);
});

test('Create catalog product no variant with single discount by percentage ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const product_1 = {product_name:'Kompor', product_variant:'Kompor', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'Hp Xiaomi', product_variant:'Hp Xiaomi', product_sku:'', product_price:'', quantity:'2'};
    const discount_method = 'Percentage'
    const discount_by_percentage_1 = {percentage:'10', max_discount_value:'10000000000', minimum_purchase:'100'}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByPercentage(discount_by_percentage_1)
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_percentage_1);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_percentage_1)
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with single discount by fixed amount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const product_1 = {product_name:'Kompor', product_variant:'Kompor', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'Hp Xiaomi', product_variant:'Hp Xiaomi', product_sku:'', product_price:'', quantity:'2'};
    const discount_method = 'Fixed Amount'
    const discount_by_fixed_amount_1 = {nominal:'1000', minimum_purchase:'10'}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByFixedAmount(discount_by_fixed_amount_1)
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_fixed_amount_1);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_fixed_amount_1)
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with multiple discount by percentage ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const product_1 = {product_name:'Kompor', product_variant:'Kompor', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'Hp Xiaomi', product_variant:'Hp Xiaomi', product_sku:'', product_price:'', quantity:'2'};
    const discount_method = 'Percentage'
    const discount_by_percentage_1 = {percentage:'10', max_discount_value:'10000', minimum_purchase:'100'}
    const discount_by_percentage_2 = {percentage:'20', max_discount_value:'20000', minimum_purchase:'200'}
    const discount_by_percentage_3 = {percentage:'30', max_discount_value:'30000', minimum_purchase:'300'}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByPercentage(discount_by_percentage_1, discount_by_percentage_2, discount_by_percentage_3);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_percentage_1, discount_by_percentage_2, discount_by_percentage_3);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_percentage_1, discount_by_percentage_2, discount_by_percentage_3)
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product no variant with multiple discount by fixed amount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG3']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:''}
    const product_1 = {product_name:'Kompor', product_variant:'Kompor', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'Hp Xiaomi', product_variant:'Hp Xiaomi', product_sku:'', product_price:'', quantity:'2'};
    const discount_method = 'Fixed Amount'
    const discount_by_fixed_amount_1 = {nominal:'1000', minimum_purchase:'10'}
    const discount_by_fixed_amount_2 = {nominal:'2000', minimum_purchase:'20'}
    const discount_by_fixed_amount_3 = {nominal:'3000', minimum_purchase:'30'}

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByFixedAmount(discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_1, product_2);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with single discount by percentage ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const discount_method = 'Percentage'
    const discount_by_percentage_1 = {percentage:'10', max_discount_value:'10000', minimum_purchase:'100'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByPercentage(discount_by_percentage_1)
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_percentage_1);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_percentage_1);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with single discount by fixed amount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const discount_method = 'Fixed Amount'
    const discount_by_fixed_amount_1 = {nominal:'1000', minimum_purchase:'10'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByFixedAmount(discount_by_fixed_amount_1)
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_fixed_amount_1);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_fixed_amount_1);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with multiple discount by percentage ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const discount_method = 'Percentage'
    const discount_by_percentage_1 = {percentage:'10', max_discount_value:'10000', minimum_purchase:'100'}
    const discount_by_percentage_2 = {percentage:'20', max_discount_value:'20000', minimum_purchase:'200'}
    const discount_by_percentage_3 = {percentage:'30', max_discount_value:'30000', minimum_purchase:'300'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByPercentage(discount_by_percentage_1, discount_by_percentage_2, discount_by_percentage_3)
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_percentage_1, discount_by_percentage_2, discount_by_percentage_3);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_percentage_1, discount_by_percentage_2, discount_by_percentage_3);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Create catalog product with variant with multiple discount by fixed amount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const discount_method = 'Fixed Amount'
    const discount_by_fixed_amount_1 = {nominal:'1000', minimum_purchase:'10'}
    const discount_by_fixed_amount_2 = {nominal:'2000', minimum_purchase:'20'}
    const discount_by_fixed_amount_3 = {nominal:'3000', minimum_purchase:'30'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
    await melakaCatalogPromotionCreatePage.setDiscountByFixedAmount(discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3)
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Click see catalog detail button
    await melakaCatalogPromotionPage.clickSeeDetailButton();
    // Validate catalog with discount detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithDiscount(discount_method, discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3);
    // Validate catalog detail
    await melakaCatalogPromotionPage.validateCatalogDetailWithVariant(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Copy catalog link via api
    var apiContext1 = await request.newContext();
    var login1 = new SaasAPIBase(apiContext1);
    var catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate discount popup on catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_fixed_amount_1, discount_by_fixed_amount_2, discount_by_fixed_amount_3);
    // Go to login page
    await loginPage.goToLoginPage();
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate user can not open catalog buyer when catalog is inactive and deleted ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp-e2e )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' ,url:''}
    const store_name = 'Account B'
    const product = {product_name:'Auto voucher baju kemeja', product_variant:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};

    test.slow();
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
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
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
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
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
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
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Assert catalog page is 404 when the catalog status is inactive
    await melakaCatalogPromotionBuyerPage.validateCatalogPageNotFound();
});

// New Test Cases

test('Validate user submit general settings with valid format (  tags: )', async ({page})=>
{
});

test('Validate user submit general settings with invalid zipcode (  tags:  )', async ({page})=>
{
});

test('Validate user add bank account catalog ( tags: )', async ({page})=>
{
});

test('Validate user edit bank account catalog( tags: )', async ({page})=>
{
});

test('Validate general settings prefilled (store name, phone number, bank account) field ( tags: )', async ({page})=>
{
});

test('Validate general settings logos with invalid file size( tags: )', async ({page})=>
{
});

test('Validate general settings logos with invalid file format( tags: )', async ({page})=>
{
});

test('Validate filter catalog based on active inactive and all catalog( tags: )', async ({page})=>
{
});

test('Validate filter catalog based on all catalog when no result( tags: )', async ({page})=>
{
});

test('Validate filter catalog based on active catalog when no result ( tags: )', async ({page})=>
{
});

test('Validate filter catalog based on inactive catalog when no result ( tags: )', async ({page})=>
{
});
