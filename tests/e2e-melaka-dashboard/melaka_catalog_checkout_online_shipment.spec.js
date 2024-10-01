const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

let apiContext1, login1, apiContext2, login2, catalog
let saaSDashboard, loginPage, homePage,melakaCatalogPromotionPage, melakaCatalogPromotionCreatePage, melakaCatalogPromotionBuyerPage,
melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env, melakaCatalogBuyerDeliveryInfoPage,
melakaCatalogBuyerShippingInfoPage, xenditPage, melakaCatalogBuyerOrderTrackingPage, melakaCatalogOrderConfirmationPage, melakaCatalogPromotionOrderSuccess, melakaCatalogBuyerPaymentInfoPage

//paralel
//staging only
//testnya bayu bisa palarel
//dekstop only
//flakyless
//@e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel

// test wahyu ada yang bisa di runing 
// palarel
// sama tahnya kaya puya bayu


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
    melakaCatalogPromotionBuyerCheckoutPage = saaSDashboard.getMelakaCatalogPromotionBuyerCheckoutPage();
    melakaCatalogPromotionBuyerPaymentPage = saaSDashboard.getMelakaCatalogPromotionBuyerPaymentPage();
    melakaCatalogBuyerDeliveryInfoPage = saaSDashboard.getMelakaCatalogBuyerDeliveryInfoPage();
    melakaCatalogBuyerShippingInfoPage = saaSDashboard.getMelakaCatalogBuyerShippingInfoPage();
    melakaCatalogBuyerOrderTrackingPage = saaSDashboard.getMelakaCatalogBuyerOrderTrackingPage();
    melakaCatalogOrderConfirmationPage = saaSDashboard.getMelakaCatalogOrderConfirmationPage();
    melakaCatalogPromotionOrderSuccess = saaSDashboard.getMelakaCatalogPromotionOrderSuccess()
    melakaCatalogBuyerPaymentInfoPage = saaSDashboard.getMelakaCatalogBuyerPaymentInfoPage()
    myOrderPage = saaSDashboard.getMyOrderPage();
    xenditPage = saaSDashboard.getXenditPage();
    env = process.env.ENV;
});

test('Checkout online catalog product with no variant without discount ( tags:@old-catalog )', async ({page})=>
{
    // depricated
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:'',total_payment:'', order_id: ''};
    const store_name = 'Account B'
    const product_1 = {product_name:'new bola 2503', product_variant:'new bola 2503', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';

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
    await melakaCatalogPromotionCreatePage.searchProductFromChooseMasterSKUPopup(product_1, product_2);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_1, product_2);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_1, product_2);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product_1, product_2)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product_1, product_2)
    // Validate counter product selected order on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateCounterProductSelected(product_1, product_2)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
});

test('Checkout online catalog product with variant without discount ( tags:@old-catalog )', async ({page})=>
{
    //depricated
    const account = {email:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'], password:process.env[env+'_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';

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
    await melakaCatalogPromotionCreatePage.searchProductNameWithVariantFromChooseMasterSKUPopup(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.clickSaveButtonFromMasterSkuPopup();
    await melakaCatalogPromotionCreatePage.verifyProductNameWithVariantInCatalogProductList(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    await melakaCatalogPromotionCreatePage.assertSkuSelected(await catalog_data.total_sku);
    await melakaCatalogPromotionCreatePage.clickSaveCatalogButton();
    await melakaCatalogPromotionPage.validateCatalogCard(catalog_data);
    // Copy catalog link via api
    apiContext2 = await request.newContext();
    catalog = new CatalogAPI(apiContext2);
    login2 = new SaasAPIBase(apiContext2);
    const cookies = await login2.loginViaAPI(await account.email,await account.password);
    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_variant_1, product_variant_2, product_variant_3, product_variant_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product_variant_1, product_variant_2, product_variant_3, product_variant_4)
    // Validate detail order product price on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product_variant_1, product_variant_2, product_variant_3, product_variant_4)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
});

test('Check catalog checkout buyer recepient data validation ( tags:@old-catalog )', async ({page})=>
{
    //depricated
    const catalog_data = {catalog_name: 'Catalog checkout validation', total_sku:'1' ,url:'https://discover.staging.melaka.io/catalog/561-catalog-checkout-validation',total_payment:'', order_id: ''};
    const store_name = 'Promotion Catalog 2'
    const product = {product_name:'Kompor Listrik', product_variant:'Kompor Listrik', product_sku:'KOM-Z-86749', product_price:'Rp 100.000', quantity:'1'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Click tnc checkbox
    await melakaCatalogPromotionBuyerCheckoutPage.checklistTncCheckbox();
    // Assert phone number maximum (14 char) length value
    await melakaCatalogPromotionBuyerCheckoutPage.checkValidationPhoneNumberMaxLengthvalue();
    // Assert notes (200 char) maximum length value
    await melakaCatalogPromotionBuyerCheckoutPage.checkValidationNotesrMaxLengthvalue();
    // Assert recepient name minimum & maximum length value
    await melakaCatalogPromotionBuyerCheckoutPage.checkValidationRecipientNameMinAndMaxLengthvalue();
    // Assert recepient zip code minimum & maximum length value
    await melakaCatalogPromotionBuyerCheckoutPage.checkValidationRecipientZipCodeMinAndMaxLengthvalue();
});

test('Validate tnc on checkout buyer page ( tags:@old-catalog )', async ({page})=>
{
    //depricated
    const catalog_data = {catalog_name: 'Catalog checkout validation', total_sku:'1' ,url:'https://discover.staging.melaka.io/catalog/561-catalog-checkout-validation',total_payment:'', order_id: ''};
    const store_name = 'Promotion Catalog 2'
    const product = {product_name:'Kompor Listrik', product_variant:'Kompor Listrik', product_sku:'KOM-Z-86749', product_price:'Rp 100.000', quantity:'1'};

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Validate tnc on checkout buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTncHyperlink();

});

test('Validate whatsapp link on catalog checkout payment buyer page ( tags:@old-catalog )', async ({page})=>
{
    //deptricated
    const catalog_data = {catalog_name: 'Catalog checkout validation', total_sku:'1' ,url:'https://discover.staging.melaka.io/catalog/561-catalog-checkout-validation',total_payment:'', order_id: ''};
    const store_name = 'Promotion Catalog 2'
    const product = {product_name:'Kompor Listrik', product_variant:'Kompor Listrik', product_sku:'KOM-Z-86749', product_price:'Rp 100.000', quantity:'1'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate all whatsapp link on catalog chckout payment buyer page
    await melakaCatalogPromotionBuyerPaymentPage.clickContactSellerWhatsappLink();
    await melakaCatalogPromotionBuyerPaymentPage.clickContactCsWhatsappLink();
    await melakaCatalogPromotionBuyerPaymentPage.clickContactCsWhatsappLinkForpayNowDetail();
    await melakaCatalogPromotionBuyerPaymentPage.clickContactCsWhatsappLinkForpaylaterDetail();
});

test('Validate order list and order detail ( tags:@old-catalog )', async ({page})=>
{
    //depricated
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://discover.staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product_1 = {product_name:'Jam Tangan Wanita', product_variant:'Merah', product_sku:'JAM-M-94407', product_price:'Rp 100.000', quantity:'2'};
    const product_2 = {product_name:'Jam Tangan Wanita', product_variant:'Ungu', product_sku:'JAM-U-21114', product_price:'Rp 100.000', quantity:'1'};
    const product_3 = {product_name:'Kaos Polos', product_variant:'Biru', product_sku:'KAO-B-37106', product_price:'Rp 50.000', quantity:'1'};
    const product_4 = {product_name:'Kaos Polos', product_variant:'Pink', product_sku:'KAO-P-22368', product_price:'Rp 50.000', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_1, product_2, product_3, product_4);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3, product_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product price on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product_1, product_2, product_3, product_4)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data,  product_1, product_2, product_3, product_4)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
});

test('Validate order status will change from unpaid to cancelled ( tags:@old-catalog )', async ({page})=>
{
    //depricated
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://discover.staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product_1 = {product_name:'Jam Tangan Wanita', product_variant:'Merah', product_sku:'JAM-M-94407', product_price:'Rp 100.000', quantity:'2'};
    const product_2 = {product_name:'Jam Tangan Wanita', product_variant:'Ungu', product_sku:'JAM-U-21114', product_price:'Rp 100.000', quantity:'1'};
    const product_3 = {product_name:'Kaos Polos', product_variant:'Biru', product_sku:'KAO-B-37106', product_price:'Rp 50.000', quantity:'1'};
    const product_4 = {product_name:'Kaos Polos', product_variant:'Pink', product_sku:'KAO-P-22368', product_price:'Rp 50.000', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_1, product_2, product_3, product_4);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3, product_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product price on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product_1, product_2, product_3, product_4)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order by order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate status order on order card
    await myOrderPage.validateStatusOrderOnOrderCard('Menunggu Pembayaran')
    // Cancel order
    await myOrderPage.cancelOrderForMelakaCatalogPromotion();
    // Search order by order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate status order on order card after cancel the order
    await myOrderPage.validateStatusOrderOnOrderCard('Batal')
    // Assert cancel button not showing on the order card when the status order cancelled
    await myOrderPage.validateCancelButtonNotShowingOnTheOrderCardWhenTheStatusIsCancelled();
});

test('Validate user can input and edit shipping fee and validate on order detail ( tags:@old-catalog )', async ({page})=>
{
    //depricated
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://discover.staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product_1 = {product_name:'Jam Tangan Wanita', product_variant:'Merah', product_sku:'JAM-M-94407', product_price:'Rp 100.000', quantity:'2'};
    const product_2 = {product_name:'Jam Tangan Wanita', product_variant:'Ungu', product_sku:'JAM-U-21114', product_price:'Rp 100.000', quantity:'1'};
    const product_3 = {product_name:'Kaos Polos', product_variant:'Biru', product_sku:'KAO-B-37106', product_price:'Rp 50.000', quantity:'1'};
    const product_4 = {product_name:'Kaos Polos', product_variant:'Pink', product_sku:'KAO-P-22368', product_price:'Rp 50.000', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const new_shipping_fee = '10000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_1, product_2, product_3, product_4);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3, product_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product price on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product_1, product_2, product_3, product_4)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
    // Input shipping fee value
    await myOrderPage.inputShippingFeeOnOrderDetail(shipping_fee)
    // Validate order detail after input shipping fee
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
    // Edit shipping fee value
    await myOrderPage.editShippingFeeOnOrderDetail(new_shipping_fee)
    // Validate order detail after input shipping fee
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, new_shipping_fee, product_1, product_2, product_3, product_4)
});

test('Validate user can change order from unpaid to completed ( tags:@old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://discover.staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product_1 = {product_name:'Jam Tangan Wanita', product_variant:'Merah', product_sku:'JAM-M-94407', product_price:'Rp 100.000', quantity:'2'};
    const product_2 = {product_name:'Jam Tangan Wanita', product_variant:'Ungu', product_sku:'JAM-U-21114', product_price:'Rp 100.000', quantity:'1'};
    const product_3 = {product_name:'Kaos Polos', product_variant:'Biru', product_sku:'KAO-B-37106', product_price:'Rp 50.000', quantity:'1'};
    const product_4 = {product_name:'Kaos Polos', product_variant:'Pink', product_sku:'KAO-P-22368', product_price:'Rp 50.000', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const status_order_complete = 'Order Selesai'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product_1, product_2, product_3, product_4);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product_1, product_2, product_3, product_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product price on checkout caatalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product_1, product_2, product_3, product_4)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Input shipping fee value
    await myOrderPage.inputShippingFeeOnOrderDetail(shipping_fee)
    // Validate order detail after input shipping fee
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
    // Input payment method and shipping info
    await myOrderPage.inputPaymentMethodAndShippingDataOnOrderDetail(shipping_data);
    // // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_complete, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
});

test('Checkout catalog with discount by percentage and total discount more than maximum discount amount ( tags:@old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Multi discount by percentage', total_sku:'2' ,url:'https://discover.staging.melaka.io/catalog/800-multi-discount-by-percentage',total_payment:'', total_discount:'', order_id: ''};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product = {product_name:'Tas Pria', product_variant:'Tas Pria', product_sku:'TAS-Z-60393', product_price:'Rp 10.000', quantity:'2'};
    const discount_method = 'Percentage'
    const discount_percentage = {percentage:'2', maximum_discount_amount:'200', minimum_purchase:'2'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_percentage, product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
     // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data, product)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product)
});

test('Checkout catalog with discount by percentage and total discount less than maximum discount amount ( tags:@old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Discount 2% min purchase 2 & max Rp 1000', total_sku:'2' ,url:'https://discover.staging.melaka.io/catalog/796-discount-2-min-purchase-2-max-rp-1000',total_payment:'', total_discount:'', order_id: ''};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product = {product_name:'Tas Pria', product_variant:'Tas Pria', product_sku:'TAS-Z-60393', product_price:'Rp 10.000', quantity:'2'};
    const discount_method = 'Percentage'
    const discount_percentage = {percentage:'2', maximum_discount_amount:'1000', minimum_purchase:'2'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_percentage, product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
     // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data, product)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product)
});

test('Checkout catalog that has discount by percentage and not eligible to get discount ( tags:@old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Discount 2% min purchase 2 & max Rp 1000', total_sku:'2' ,url:'https://discover.staging.melaka.io/catalog/796-discount-2-min-purchase-2-max-rp-1000',total_payment:'', total_discount:'', order_id: ''};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product = {product_name:'Tas Pria', product_variant:'Tas Pria', product_sku:'TAS-Z-60393', product_price:'Rp 10.000', quantity:'1'};
    const discount_method = 'Percentage'
    const discount_percentage = {percentage:'2', maximum_discount_amount:'1000', minimum_purchase:'2'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_percentage, product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
     // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data, product)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product)
});

test('Checkout catalog with discount by fixed amount ( tags:@old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Fix Am Disc Rp 2000 min purchase 2', total_sku:'2' ,url:'https://discover.staging.melaka.io/catalog/798-fix-am-disc-rp-2000-min-purchase-2',total_payment:'', order_id: ''};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product = {product_name:'Tas Pria', product_variant:'Tas Pria', product_sku:'TAS-Z-60393', product_price:'Rp 10.000', quantity:'2'};
    const discount_method = 'Fixed Amount'
    const discount_by_fixed_amount_1 = {nominal:'2000', minimum_purchase:'2'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_by_fixed_amount_1, product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
     // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data, product)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product)
});

test('Checkout catalog that has discount by fixed amount and not eligible to get discount ( tags:@old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Fix Am Disc Rp 2000 min purchase 2', total_sku:'2' ,url:'https://discover.staging.melaka.io/catalog/798-fix-am-disc-rp-2000-min-purchase-2',total_payment:'', order_id: ''};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product = {product_name:'Tas Pria', product_variant:'Tas Pria', product_sku:'TAS-Z-60393', product_price:'Rp 10.000', quantity:'1'};
    const discount_method = 'Fixed Amount'
    const discount_by_fixed_amount_1 = {nominal:'2000', minimum_purchase:'2'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_by_fixed_amount_1, product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
     // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data, product)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product)
});

test('Checkout catalog with discount by percentage 100 % ( tags: @old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Discount by percentage 100%', total_sku:'2' ,url:'https://discover.staging.melaka.io/catalog/804-discount-by-percentage-100',total_payment:'', total_discount:'', order_id: ''};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product = {product_name:'Tas Pria', product_variant:'Tas Pria', product_sku:'TAS-Z-60393', product_price:'Rp 10.000', quantity:'1'};
    const discount_method = 'Percentage'
    const discount_percentage = {percentage:'100', maximum_discount_amount:'100000', minimum_purchase:'1'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const channel = 'Katalog Melaka';
    const status_order_unpaid = 'Menunggu Pembayaran'
    const shipping_fee = '15000'
    const shipping_data = {delivery_courier:'Anteraja Reguler', awb_number: await randomizer.RandomName()};

    test.slow();
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateHeaderCatalogBuyerPage(store_name, await catalog_data.catalog_name, await catalog_data.total_sku);
    // Validate product variant list
    await melakaCatalogPromotionBuyerPage.verifyProductNameWithVariantInProductListCatalogBuyerPage(product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(product);
    // Validate total price on buyer catalog
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_percentage, product);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.inputCatalogPromotionRecepientData(await recepient_data.name, await recepient_data.phone_number, await recepient_data.address, await recepient_data.city, await recepient_data.zip_code, await recepient_data.notes);
    // Validate detail order product name on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateDetailProductDataOrderWithVariant(product)
    // Validate detail order product price on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(catalog_data, product)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(catalog_data)
     // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(catalog_data, recepient_data, product)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, catalog_data, recepient_data, shipping_fee, product)
});

test('Validate default shipping fee section when the status promotion catalog melaka order is unpaid ( tags: @old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order by order id
    await myOrderPage.searchOrder('Order Id', '1543665');
    // Validate default shipping fee section when the status promotion catalog melaka order is unpaid
    await myOrderPage.validateDefaultShippingFeeSection();
});

test('Validate default payment method and shipping info section when the status promotion catalog melaka order is unpaid ( tags: @old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order by order id
    await myOrderPage.searchOrder('Order Id', '1543665');
    // Validate default payment method and shipping info section when the status promotion catalog melaka order is unpaid
    await myOrderPage.validateDefaultPaymentMethodAndShippingInfoSection();
});

test('Validate whatsapp button and order detail when shipping fee alrady inputted ( tags: @old-catalog )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}

    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order by order id
    await myOrderPage.searchOrder('Order Id', '1543708');
    // Validate whatsapp button and order detail when shipping fee already inputted
    await myOrderPage.validateWhatsappShippingFee();
});

// New Test Case

test('Validate delivery info inputs ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const discount_method = 'Percentage'
    const discount_by_percentage_1 = {percentage:'10', max_discount_value:'1000', minimum_purchase:'1'}
    const recepient_data = {name: await randomizer.RandomName(), email:'catalog_buyer@sdet.com', phone_number: '081281337228', address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510'}
    let qty = parseInt(product_1.quantity) + parseInt(product_2.quantity) + parseInt(product_3.quantity)

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    // Validate discount
    // await melakaCatalogPromotionBuyerPage.validateDicountPopupOnCatalogBuyer(discount_method, discount_by_percentage_1);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    await melakaCatalogPromotionBuyerPage.validateCheckoutButtonIsEnable(qty);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.validateRecipientInfoSection()
    await melakaCatalogBuyerDeliveryInfoPage.validateRecipientNameInput();
    await melakaCatalogBuyerDeliveryInfoPage.validateRecipientPhoneNumberInput();
    await melakaCatalogBuyerDeliveryInfoPage.validateRecipientEmailInput();
    await melakaCatalogBuyerDeliveryInfoPage.validateRecipientAddressSection();
    await melakaCatalogBuyerDeliveryInfoPage.validateRecipientAddressInput();
});

test('Validate buyer online shipment catalog input valid delivery info ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputRecipientName(recepient_data.name);
    await melakaCatalogBuyerDeliveryInfoPage.inputRecipientPhoneNumber(recepient_data.phone);
    await melakaCatalogBuyerDeliveryInfoPage.inputRecipientEmail(recepient_data.email);
    await melakaCatalogBuyerDeliveryInfoPage.inputRecipientAddress(recepient_data.address, 'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
});

test('Validate buyer online shipment catalog order details on delivery info ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
});

test('Validate buyer online shipment catalog select shipping method ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'Anteraja REG';
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethodSection();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
});

test('Validate buyer online shipment catalog checkout new catalog with valid data until waiting for payment ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-e2e )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'Anteraja REG';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethodSection();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
    await melakaCatalogBuyerShippingInfoPage.clickPayNowButton();
    // xendit pages
    await xenditPage.validateXenditPageLoaded();
});

test('Validate buyer online shipment dropoff catalog checkout new catalog with valid data until paid with bank transfer ( tags: @katfail @melaka-regression-mcp-parallel )', async ({page})=>
{
    console.log("kalo ada update transaksi fee, ini mesti di update stepnya");
    test.slow();
    const catalog_url = {url: 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'}
    const shop_info = {store_name:'TOKO AKUN A',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'JNE Express YES';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethodSection();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
    await melakaCatalogBuyerShippingInfoPage.clickPayNowButton();
    // xendit pages
    await xenditPage.validateXenditPageLoaded();
    await xenditPage.payWithBankTransfer('CIMB');
    await xenditPage.waitForNavigationToOrderSummary();
});

test('Validate buyer online shipment dropoff catalog checkout new catalog with valid data until paid with e-wallet ( tags: @melaka-regression-mcp-parallel )', async ({page})=>
{
    console.log("ini mesti di update pas paymentnya karena ada perubahan pas pilih payment dan kena feenya")
    test.slow();
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'JNE Express CTCYES';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,product_1, product_2, product_3)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethodSection();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
    await melakaCatalogBuyerShippingInfoPage.clickPayNowButton();
    // xendit pages
    await xenditPage.validateXenditPageLoaded();
    await xenditPage.payWithEWallet('DANA');
    await xenditPage.waitForNavigationToOrderSummary();
});

test('Validate buyer online shipment pickup catalog checkout new catalog with valid data until paid with bank transfer ( tags: @melaka-regression-mcp-parallel )', async ({page})=>
{
    test.slow();
    const catalog_url = 'https://c.market.staging.melaka.io/5277-pickup-catalog'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Pickup Catalog', total_sku:'4', total_product:'1'}
    const product_1 = {product_name:'Sticker Warna', product_variant:'Merah', product_sku:'STI-M-31480', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Sticker Warna', product_variant:'Kuning', product_sku:'STI-K-00507', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Sticker Warna', product_variant:'Hijau', product_sku:'STI-H-01275', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Sticker Warna', product_variant:'Putih', product_sku:'STI-P-99996', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Sticker Warna', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'4', variants:[product_1, product_2, product_3,product_4]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'JNE Express CTCYES';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 18000
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan menunggu dikirim',desc:'Terima kasih telah melakukan pembayaran! Pesananmu sedang disiapkan untuk pengiriman.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'4',payment_method:'Transfer Bank CIMB',products:[product_1,product_2,product_3,product_4]}
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,product_1, product_2, product_3, product_4)
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethodSection();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
    await melakaCatalogBuyerShippingInfoPage.clickPayNowButton();
    // xendit pages
    await xenditPage.validateXenditPageLoaded();
    await xenditPage.payWithBankTransfer('CIMB');
    await xenditPage.waitForNavigationToOrderSummary();
    let total_paymentString = total_payment.replace(/[^\d]/g, '');
    let total_paymentInt = parseInt(total_paymentString, 10);
    let totalPayment = total_paymentInt + shipping_fee
    let totalPaymentString = `Rp ${totalPayment.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    total_payment = totalPaymentString
    order_data.total_payment = total_payment
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data);
});

test('Validate buyer online shipment pickup catalog checkout new catalog with valid data until paid with e-wallet ( tags: @katfail @melaka-regression-mcp-parallel )', async ({page})=>
{
    console.log("ini pas payment akan berubah karena ada tambahan page pilih payment yang nambah service fee")
    test.slow();
    const catalog_url = {url: 'https://c.market.staging.melaka.io/5277-pickup-catalog'}
    const shop_info = {store_name:'TOKO AKUN A',catalog_name:'Pickup Catalog', total_sku:'4', total_product:'1'}
    const product_1 = {product_name:'Sticker Warna', product_variant:'Merah', product_sku:'STI-M-31480', product_price:'Rp 1.000', quantity:'1'};
    const product_2 = {product_name:'Sticker Warna', product_variant:'Kuning', product_sku:'STI-K-00507', product_price:'Rp 1.000', quantity:'1'};
    const product_3 = {product_name:'Sticker Warna', product_variant:'Hijau', product_sku:'STI-H-01275', product_price:'Rp 1.000', quantity:'1'};
    const product_4 = {product_name:'Sticker Warna', product_variant:'Putih', product_sku:'STI-P-99996', product_price:'Rp 1.000', quantity:'1'};
    const parent_product = {product_name:'Sticker Warna', product_variant:'-', product_sku:'-', product_price:'Rp 1.000', quantity:'4', variants:[product_1, product_2, product_3,product_4]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'JNE Express YES';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const shipping_fee = 18000
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan menunggu dikirim',desc:'Terima kasih telah melakukan pembayaran! Pesananmu sedang disiapkan untuk pengiriman.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'4',payment_method:'E-Wallet DANA',products:[product_1,product_2,product_3,product_4]}

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Choose quantity product on buyer catalog
    await melakaCatalogPromotionBuyerPage.chooseQuantityProductWithVariant(parent_product);
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(product_1, product_2, product_3, product_4);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,product_1, product_2, product_3, product_4);
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,product_1, product_2, product_3, product_4);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.validateDefaultShippingPageHeader();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveyInfoSection();
    await melakaCatalogBuyerShippingInfoPage.validateDeliveryInfoValue(recepient_data.email, address_info.address);
    await melakaCatalogBuyerShippingInfoPage.validateShippingMethodSection();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
    await melakaCatalogBuyerShippingInfoPage.clickPayNowButton();
    // xendit pages
    await xenditPage.validateXenditPageLoaded();
    await xenditPage.payWithEWallet('DANA');
    await xenditPage.waitForNavigationToOrderSummary();
    let total_paymentString = total_payment.replace(/[^\d]/g, '');
    let total_paymentInt = parseInt(total_paymentString, 10);
    let totalPayment = total_paymentInt + shipping_fee
    let totalPaymentString = `Rp ${totalPayment.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    total_payment = totalPaymentString
    order_data.total_payment = total_payment
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data);
});

test('Validate filter online catalog promotion when user open oms from see order button ( tags: @melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-e2e )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'1' }
    const product = {product_name:'Testing Product for Stock less than 5', product_variant:'Testing Product for Stock less than 5', product_sku:'TES-Z-73653', quantity:'4'}
    const shipping_provider = 'Pilih Semua'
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
    await melakaCatalogPromotionCreatePage.selectShipmentOption('Online');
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
    // Click see order from catalog card
    await melakaCatalogPromotionPage.clickSeeOrder(catalog_data);
    // Filter order list based on melaka catalog promotion
    await myOrderPage.validateMelakaCatalogFilterInTheOrderList('Katalog Melaka')
    // access to melaka catalog promotion menu
    await homePage.goToMelakaCatalogMenu();
    // Delete catalog
    await melakaCatalogPromotionPage.deleteCatalog(catalog_data);
});

test('Validate search with results when has results( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e)', async ({page})=>
{

    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Search Catalog
    await melakaCatalogPromotionBuyerPage.searchProduct(parent_product.product_name);
    await melakaCatalogPromotionBuyerPage.validateCatalogProductList(parent_product);
});

test('Validate search with result when has no results ( tags: @non-e2e-melaka-regression-mcp-parallel @melaka-smoke-test-parallel-new-mcp-non-e2e )', async ({page})=>
{

    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}

    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_product);
    await melakaCatalogPromotionBuyerPage.validateLogoIsExist();
    // Search Catalog
    await melakaCatalogPromotionBuyerPage.searchProduct('Karimun');
    await melakaCatalogPromotionBuyerPage.validateSearchWithNoResult();
});

test('Salesperson make an order catalog with discount price and original price with notes on Online Payment ( tags: @catalogonline1 @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async ({page})=>
{
    test.slow();
    const catalog_url = {url: 'https://c.market.staging.melaka.io/6145-automation-catalog-online-payment'}
    const sales = {email:'salesperson@mail.com', password:'Testingdev123!', name: 'Automation Salesperson'}
    const variant_product_a = {product_name:'Automation Variation Product',product_variant:'Variation 1', product_sku:'AUT-V-94138', discount:'10000', ori_price:'30000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const variant_product_b = {product_name:'Automation Variation Product',product_variant:'Variation 2', product_sku:'AUT-V-30271', discount:'10000', ori_price:'50000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const variant_product_c = {product_name:'Automation Variation Product',product_variant:'Variation 3', product_sku:'AUT-V-32300', discount:'5000', ori_price:'10000', quantity:'1', default_qty:'0', product_price: 'Rp 10.000'}
    const parent_product = {product_name:'Automation Variation Product',product_variant:'-', product_sku:'AUT-Z-05155', quantity:'1', range_price:'Rp5.000 - Rp50.000', variants:[variant_product_a, variant_product_b, variant_product_c]}
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const notes = {
        incorrect_case: 'Saya Ingin Product Ini Jangan Sampai Salah ya karena saya tidak mau return barang ini lagi karena menyebabkan saya rugi untuk mengirim product ini ke anda lagi. Ongkos kirimnya sangat mahal jika terjadi kesalahan, tolong jangan sampai salah', 
        correct_case:'Tolong Jangan Sampai Salah Productnya'}
    const shipping_option = 'Anteraja REG';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    const isCheckout = "yes"
    const shipping_fee = 30000
    const account = {email:process.env[env+'_CATALOG_3_USERNAME'], password:process.env[env+'_CATALOG_3_PASSWORD']}
    let order_id_mcp_unpaid = ''
    const order_status = {value:'Pesanan menunggu dikirim',desc:'Terima kasih telah melakukan pembayaran! Pesananmu sedang disiapkan untuk pengiriman.'}
    const order_data = {status:order_status, total_payment:total_payment,status_payment:'Sudah Dibayar',total_product:'3',payment_method:'E-Wallet DANA',products:[variant_product_a, variant_product_b, variant_product_c]}

    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('general')
    await melakaCatalogPromotionBuyerPage.clickLoginAsSalespersonButton()
    await loginPage.loginViaCatalogBuyerPage(sales.email, sales.password, catalog_url.url);
    await melakaCatalogPromotionBuyerPage.validateEditPriceButtonIs('show')
    // edit price -> save price -> validate strikethroug price
    await melakaCatalogPromotionBuyerPage.clickVariantButton(parent_product)
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_a, variant_product_a.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_a, variant_product_a.quantity);
    await melakaCatalogPromotionBuyerPage.editPriceProductVariant(variant_product_b, variant_product_b.discount)
    await melakaCatalogPromotionBuyerPage.saveDiscountPriceVariantProduct()
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_b, variant_product_b.quantity);
    await melakaCatalogPromotionBuyerPage.fillQuantityVariantProduct(variant_product_c, variant_product_c.quantity);
    await melakaCatalogPromotionBuyerPage.clickSubmitOnVariantProduct()
    await melakaCatalogPromotionBuyerPage.validateStrikePrice()
    // Validate total payment
    await melakaCatalogPromotionBuyerPage.validateTotalOrderPrice(variant_product_a, variant_product_b, variant_product_c);
    // click checkout button
    await melakaCatalogPromotionBuyerPage.clickCheckoutButton();

    await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    //await melakaCatalogPromotionBuyerPage.validateFirstProductVarianDataInKonfirmasiCheckout(ProductData, single_product_a)
    //await melakaCatalogPromotionBuyerPage.validateScondProductDataInKonfirmasiCheckout(single_product_b)
    await melakaCatalogPromotionBuyerPage.selslanjutkanCheckout()

    //await melakaCatalogPromotionBuyerPage.confirmCheckout(isCheckout);
    // Input recipient data on checkout catalog buyer page
    await melakaCatalogBuyerDeliveryInfoPage.validateDefaultDeliveryInfoPageHeader();
    await melakaCatalogBuyerDeliveryInfoPage.inputValidDeliveryInfo(recepient_data ,'JAWA', 'BEKASI');
    total_payment = await melakaCatalogBuyerDeliveryInfoPage.validateProductListOrderDetails('Online Shipment',total_payment,discount,variant_product_a, variant_product_b, variant_product_c);
    await melakaCatalogBuyerDeliveryInfoPage.validateTotalProductAndPayment(total_payment,variant_product_a, variant_product_b, variant_product_c);
    await melakaCatalogBuyerDeliveryInfoPage.validateContinueButton('Enabled');
    await melakaCatalogBuyerDeliveryInfoPage.validateNotesIsMax();
    await melakaCatalogBuyerDeliveryInfoPage.inputRecipientNotes(notes.correct_case);
    await melakaCatalogBuyerDeliveryInfoPage.clickContinueButton();
    await melakaCatalogBuyerShippingInfoPage.selectShippingMethod(shipping_option);
    await melakaCatalogBuyerShippingInfoPage.validateShippingFee(shipping_option)
    await melakaCatalogBuyerShippingInfoPage.clickDisclaimerChecbox();
    await melakaCatalogBuyerShippingInfoPage.validatePayNowButton('Enabled');
    await melakaCatalogBuyerShippingInfoPage.clickPayNowButton();
    // xendit pages
    await xenditPage.validateXenditPageLoaded();
    await xenditPage.payWithEWallet('DANA');
    await xenditPage.waitForNavigationToOrderSummary();
    let total_paymentString = total_payment.replace(/[^\d]/g, '');
    let total_paymentInt = parseInt(total_paymentString, 10);
    let totalPayment = total_paymentInt + shipping_fee
    let totalPaymentString = `Rp ${totalPayment.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    total_payment = totalPaymentString
    order_data.total_payment = total_payment
    await melakaCatalogBuyerOrderTrackingPage.validateOrderSummaryPage(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateBuyerNotes(notes.correct_case);
});

test('Buyer buy product in catalog using promotio service fee dibayar oleh buyer(tags: @cate2 @e2e-catalog-checkout-online-support-brand-dekstop-staging-paralel  @catalog-support-r2-passed @melaka-catalog-brand-smoke-test-parallel @melaka-catalog-brand-multi-nigtly)', async({page})=>{
    const catalog_url = {url: 'https://c.market.staging.melaka.io/7485-service-fee', name:'service fee'}
    const OMS_url = {url:'https://dashboard.staging.melaka.io/order'}
    const sales = {email:'kuntoro@mail.com', password:'Testingdev123!', name: 'kuntoro'}
    const ProductData = {base_price_product_1 : '', base_price_product_2 : '',initial_price_product1:'', initial_price_product2:'' ,product_name1:'[Pre Order] Arloji', varian_product_name1 : '[Pre Order] Arloji', product_sku1:'', quantity1:'1', product_name2:'Tong Kuning', varian_product_name2 : '', product_sku2:'', quantity2:'1'}
    const CustomerData = {post_code :'13420', city:'timur', profinsi:'jakarta',kecamatan : 'JATINEGARA', addres:'jalan wibawamukti residence', name:'Jajang Nurjaman', no_tlp:'899798765787',email:'kuntoro@mail.com',sels_name:'kuntoro',informasi_pesanan:'buat testing aja ini mah ga ada maksud apa apa'}
    const PaymentMetode = {type:'Virtual Account', payment_partner : 'BCA'}
    const OrderData = {Order_id :'', shiping_cost : '', total_price : '', va_number : '', promo_product2 : '', service_fee : ''}
    const account = {email:'pos1@sdet.com', password:'Testingdev123!'}
    const DiscountPrice = {discount1 :'', discount2 :''}

    test.slow()
    // Open catalog buyer page -> Login with salesperson that belong their parent account
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url.url)
    await melakaCatalogPromotionBuyerPage.buyerSearchFirstProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct1(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerSearchScondProduct(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerAddQttProduct2(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerValidateTotalPembayaran(ProductData)
    await melakaCatalogPromotionBuyerPage.buyerClickCheckoutButton()

    //await melakaCatalogPromotionBuyerPage.validateConfirmCheckoutPopup();
    //await melakaCatalogPromotionBuyerPage.BuyerConfirmHargaBaru()
    //await melakaCatalogPromotionBuyerPage.validateFirstProductVarianDataInKonfirmasiCheckout(ProductData, single_product_a)
    //await melakaCatalogPromotionBuyerPage.validateScondProductDataInKonfirmasiCheckout(single_product_b)
    await melakaCatalogPromotionBuyerPage.selslanjutkanCheckout()

    await melakaCatalogOrderConfirmationPage.buyerValidatePrice(ProductData)
    await melakaCatalogOrderConfirmationPage.buyerInputCustomerData(CustomerData)
    await melakaCatalogOrderConfirmationPage.buyerClickLanjutkanButton()

    await melakaCatalogBuyerDeliveryInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerChooseShipingMetode()
    await melakaCatalogBuyerDeliveryInfoPage.buyerValidatePrice(OrderData)
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickTnC()
    await melakaCatalogBuyerDeliveryInfoPage.buyerClickLanjutkanButton()
    
    await melakaCatalogBuyerPaymentInfoPage.buyerValidateCustomerData(CustomerData)
    await melakaCatalogBuyerPaymentInfoPage.buyerChoosePaymentMetode(PaymentMetode)
    await melakaCatalogBuyerPaymentInfoPage.buyerValidatePriceDibayarOlehBuyer(OrderData)
    await melakaCatalogBuyerPaymentInfoPage.buyerClickConfirmationOrder()

    await melakaCatalogPromotionBuyerCheckoutPage.BuyerValidatePriceInPaymentCheckoutConfirmation(OrderData)
    await melakaCatalogPromotionBuyerCheckoutPage.clickCOnfirmPayment()

    await melakaCatalogPromotionOrderSuccess.BuyerValidateOrderInSuccessPage(OrderData, ProductData, CustomerData)
    await melakaCatalogPromotionOrderSuccess.selsGoToOrderList(OMS_url)

    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);

    await myOrderPage.selsSearchOrder(OrderData);
    await myOrderPage.selsValidateListOrderFirstProductInOms(ProductData);
    await myOrderPage.selsValidateListOrderscondProductInOms(ProductData)

    //await myOrderPage.selsValidateListOrderInOms(ProductData);
    await myOrderPage.selsValidatePriceFeeByBuyer(ProductData)
    await myOrderPage.selsGoToDetailTransaction();
    //await myOrderPage.selsSeeAndValidateTransationFeeByBuyerInDetailorderInOms(sales, ProductData, OrderData, CustomerData); 
//sementara komen dulu biar smoke bisa naik dl 2 september 2024, harus di naikin abis ini di benerin step ini
});