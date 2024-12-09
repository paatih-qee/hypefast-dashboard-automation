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
//@mcpn_non-smoke-ok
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
