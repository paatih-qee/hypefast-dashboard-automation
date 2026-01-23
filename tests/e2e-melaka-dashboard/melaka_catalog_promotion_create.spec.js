const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas');
const { MyBalancePage } = require('../../pages/saas-dashboard/MyBalancePage');

let apiContext2, login2, catalog, myBalancePage
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage, melakaCatalogOrderConfirmationPage, salesAppsLoginPage, salesAppsCatalogPage, editProfilePage, env;

test.describe.configure({ mode: 'parallel' });

//serial
//staging only
//dekstop only
//flakyless
//@e2e-catalog-promotion-create-dekstop-staging-serial
//@mcpn_non-smoke-ok
// per tanggal 23 feb 2024, ini belum ada update buat milih katalok yang di spit katalok b2b atau b2c
// kalo PRD Service Fee based on Payment Method akan naik, harus di tambahin atau update buat bikin b2c atau b2b

test.use({
    permissions: ['clipboard-read', 'clipboard-write']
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
    myBalancePage = saaSDashboard.getMyBalancePage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    salesAppsLoginPage = saaSDashboard.getSalesAppsLoginPage();
    salesAppsCatalogPage = saaSDashboard.getSalesAppsCatalogPage();
    editProfilePage = saaSDashboard.getEditProfilePage();

    env = process.env.ENV;
});


test('Create catalog product B2B with variant , non varian, and collection with all custom shipment and cash, bank transfer & bayar tempo payment ( tags: @kat2 @e2e-catalog-promotion-create-dekstop-staging-serial @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
{
    console.log("jangan lupa update nanti step buat create ini b2b atau b2c");
    const account = {email:'catalogcollectiondev@mail.com', password:'Testingdev123!'}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', catalog_type: 'B2B'}
    const product = {product_name:'silent block', product_parent:'mounting', collection:'CVT Part' }
    const collection_data = {totalProductCollection1:''}
    const ProductData = 
    {
        product_name1:'silent block', 
        varian_product_name1 : 'silent block', 
        product_sku1:'', 
        quantity1:'1', 
    }
    const price_perproduct = {product1 : ''}
    const sales_apps = {url: 'https://c.sales.staging.melaka.app'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.chooseCatalogType(catalog_data);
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
    await melakaCatalogPromotionCreatePage.verifyCatalogTypeLabelOnCard(catalog_data);
    await melakaCatalogPromotionCreatePage.openNewCatalogByCopyLink();
    await melakaCatalogPromotionBuyerPage.verifyB2bCatalog(catalog_data, ProductData);

    // add to cart product
    await melakaCatalogPromotionBuyerPage.sellerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData, price_perproduct)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
    await melakaCatalogPromotionBuyerPage.buyerlanjutkanCheckout()
    await melakaCatalogOrderConfirmationPage.verifySalesNameField(catalog_data);

    // //make sure b2b catalog displayed in sales apps
    // await salesAppsLoginPage.openSalesAppsURL(sales_apps.url);
    // await salesAppsCatalogPage.verifyCatalogDisplayedInSalesApps(catalog_data);
    
    //delete catalog
    await homePage.goToKatalogURL();
    await melakaCatalogPromotionCreatePage.deleteCatalog(catalog_data);
});

test('Create catalog product B2C with variant, non varian, and online shipment and online payment ( tags: @kat3 @e2e-catalog-promotion-create-dekstop-staging-serial @melaka-catalog-ds-nigtly @melaka-catalog-ds-smoke-test )', async ({page})=>
    {
        const account = {email:'catalogcollectiondev@mail.com', password:'Testingdev123!', user_name: 'toko jajang'}
        const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', catalog_type: 'B2C'}
        const product = {product_name:'silent block', product_parent:'mounting', collection:'CVT Part' }
        const collection_data = {totalProductCollection1:''}
        const ProductData = 
        {
            product_name1:'silent block', 
            varian_product_name1 : 'silent block', 
            product_sku1:'', 
            quantity1:'1', 
        }
        const price_perproduct = {product1 : ''}
    
        // Go to login page
        await loginPage.goToLoginPage();
        // Login using verified email
        await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
        // access to melaka catalog promotion menu
        await homePage.goToMelakaCatalogMenu()
        // Click add catalog button from melaka catalog promotion page
        await melakaCatalogPromotionPage.clickAddCatalogButton();
        // Create catalog without discount
        await melakaCatalogPromotionCreatePage.chooseCatalogType(catalog_data);
        await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
        // Select shipment and payment
        // Select shipment method
        await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
        await melakaCatalogPromotionCreatePage.selectShippingProviderOption('Pilih Semua')
        // Select payment method
        await melakaCatalogPromotionCreatePage.selectOnlinePayment();
    
    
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
        await melakaCatalogPromotionCreatePage.verifyCatalogTypeLabelOnCard(catalog_data);

        await melakaCatalogPromotionCreatePage.openNewCatalogByCopyLink();
        await melakaCatalogPromotionBuyerPage.verifyB2cCatalog(catalog_data, account, ProductData);
    
        // add to cart product
        await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
        await melakaCatalogPromotionBuyerPage.buyerGoToDetailProduct()
        await melakaCatalogPromotionBuyerPage.buyerGoToChooseVarianPopup()
        await melakaCatalogPromotionBuyerPage.buyerInputQttVarian1(ProductData, price_perproduct)
        await melakaCatalogPromotionBuyerPage.buyerAddVarianProduct()
        
        await melakaCatalogPromotionBuyerPage.buyerClickCekKeranjangBtn() 
        await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()
        await melakaCatalogOrderConfirmationPage.verifySalesNameField(catalog_data);

        //delete catalog
        await homePage.goToKatalogURL();
        await melakaCatalogPromotionCreatePage.deleteCatalog(catalog_data);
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

test('Branch creates catalog and validate the catalog displayed in HQ sales apps ( tags: @e2e-catalog-promotion-create-dekstop-staging-serial @melaka-catalog-ds-nigtly @melaka-smoke-test-parallel-new-mcp-e2e @branch-creates-catalog )', async ({page})=>
{
    const account = {email:'cessanatural2@gmail.com', password:'masuk123'}
    const organization_data = {organization_name: 'Cessa 1', branch_name: 'Cessa 1 Cessa 2'}
    const sales_apps_url = {url: 'https://sales.staging.melaka.io/orders'}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4', catalog_type: 'B2B'}
    const product = {product_name:'Cessa 4in1 Face & Body Lotion', product_parent:'mounting', collection:'CVT Part' }
    const headquarter_data = {email:'headquartercessa@gmail.com', password:'masuk123'}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu()
    // Click add catalog button from melaka catalog promotion page
    await melakaCatalogPromotionPage.clickAddCatalogButton();
    // Create catalog without discount
    await melakaCatalogPromotionCreatePage.chooseCatalogType(catalog_data);
    await melakaCatalogPromotionCreatePage.inputCatalogName(await catalog_data.catalog_name);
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

    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionCreatePage.verifyCatalogTypeLabelOnCard(catalog_data);
    await homePage.clickKeluarMenu();
    
    // make sure b2b catalog displayed in sales apps
    await salesAppsLoginPage.openSalesAppsURL(sales_apps_url.url);
    await loginPage.loginAsHeadquarterUser(headquarter_data.email, headquarter_data.password)
    await salesAppsCatalogPage.userClickCatalogTab();
    await salesAppsCatalogPage.verifyCatalogDisplayedInSalesApps(catalog_data);
    await salesAppsCatalogPage.verifyBranchNameOnCatalogTab(catalog_data);
    await salesAppsCatalogPage.userFiltersLocationOnSalesApps(organization_data);
    await salesAppsCatalogPage.verifyLocationHasBeenFilteredOnCatalogTab(organization_data);

    //go to profile page to logout
    await loginPage.goToProfileDashboardPage();
    await editProfilePage.clickLogoutButton();
    //login back as branch user
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    await homePage.goToMelakaCatalogMenu()
    //delete catalog
    await homePage.goToKatalogURL();
    await melakaCatalogPromotionCreatePage.deleteCatalog(catalog_data);
});
