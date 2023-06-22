const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    catalog = new CatalogAPI(apiContext);
});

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

test.skip('Validate minimum & maximum catalog name character ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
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

test.skip('Save catalog button validation ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product_1 = {product_name:'Auto multi ended 01', product_sku:'AME01'}
    const product_2 = {product_name:'Auto multi ended 02', product_sku:'AME02'}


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

test.skip('Validate empty stock label on master sku popup ( tags: @melaka-catalog-promotion )', async ({page})=>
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

test.skip('Create catalog product no variant without discount ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto voucher baju kemeja', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};
    const total_sku = "2"
    const catalog_url = {url:''};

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Copy catalog link via api
    const cookies = await login.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, catalog_name, catalog_url);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_url.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.validateProductVariantListCatalogBuyerPage(product_1, product_2);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductNoVariant(product_1, product_2);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
});

test.skip('[TO DO] Create catalog product with variant without discount ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const total_sku = "4"
    const catalog_url = {url:''};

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Copy catalog link via api
    const cookies = await login.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, catalog_name, catalog_url);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_url.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
});

test.skip('Create catalog product with variant without discount ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:''}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:''}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:''}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:''}
    const total_sku = "4"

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
});

test.skip('Validate user can choose and create product that have 0 stock ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product = {product_name:'Kupon Timezone', product_sku:'KUP-Z-15488'}
    const total_sku = "1"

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductZeroStockFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Copy catalog link
        // Not yet created
    // Open catalog buyer page
        // Not yet created
    // Assert label empty stock in catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateEmptyStockLabelInCatalogBuyerPage();
});

test.skip('Validate user can choose and create product that have less than 5 stock ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const product = {product_name:'SDET Product for Catalog', product_sku:'sdet-1', quantity:'4'}
    const total_sku = "1"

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Copy catalog link
        // Not yet created
    // Open catalog buyer page
        // Not yet created
    // Assert label almost empty stock in catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateAlmostEmptyStockLabelInCatalogBuyerPage();
    // Assert increase button will be disable when the quantity product selected same with total product
    await melakaCatalogPromotionBuyerPage.addQuantityProductUntilSameWithTotalProduct(product);
    // Assert checkout button will be enable when product selected more than 1
    await melakaCatalogPromotionBuyerPage.validateCheckoutButtonIsEnable(await product.quantity)
    // Assert checkout button will be disable when product selected equal 0
    await melakaCatalogPromotionBuyerPage.validateCheckoutButtonIsDisable('0')
});

test.skip('Validate user redirect to melaka promotion catalog list after click back button from create page ( tags: @melaka-catalog-promotion )', async ({page})=>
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

test.skip('Validate default catalog buyer page ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto multi ended 01', product_sku:'', product_price:''}
    const product_2 = {product_name:'Auto multi ended 02', product_sku:'', product_price:''}
    const total_sku = "2"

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Copy catalog link
        // Not yet created
    // Open catalog buyer page
        // Not yet created
    // Validate default catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(store_name, catalog_name, total_sku);
    // Validate default product variant list
    await melakaCatalogPromotionBuyerPage.validateProductVariantListCatalogBuyerPage(product_1, product_2);
});

test.skip('Delete catalog from catalog list ( tags: @melaka-catalog-promotion )', async ({page})=>
{
    const account = {email:'akuna@mail.com', password:'Testingdev123!'};
    const catalog_name = await randomizer.RandomCatalogName();
    const store_name = 'Account B'
    const product_1 = {product_name:'Auto multi ended 01', product_sku:'', product_price:'', quantity:'1'}
    const product_2 = {product_name:'Auto multi ended 02', product_sku:'', product_price:'', quantity:'2'}
    const total_sku = "2"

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
    await melakaCatalogPromotionCreatePage.inputCatalogName(catalog_name);
    await melakaCatalogPromotionCreatePage.clickChooseProductSkuButton();
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_name, total_sku);
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_name);
});