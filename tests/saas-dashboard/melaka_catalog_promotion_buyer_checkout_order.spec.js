const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const randomizer = require('../../helper/randomizer_user_saas')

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
    myOrderPage = saaSDashboard.getMyOrderPage();
    env = process.env.ENV;
});

test('Checkout catalog product with no variant without discount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'2' ,url:'',total_payment:'', order_id: ''};
    const store_name = 'Account B'
    const product_1 = {product_name:'new bola 2503', product_variant:'new bola 2503', product_sku:'', product_price:'', quantity:'1'};
    const product_2 = {product_name:'TONG KUNING', product_variant:'TONG KUNING', product_sku:'', product_price:'', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: await randomizer.RandomPhoneNumber(), address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';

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
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(product_1, product_2)
    // Validate counter product selected order on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.validateCounterProductSelected(product_1, product_2)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(total_payment, product_1, product_2)
});

test('Checkout catalog product with variant without discount ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:'akunb@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: await randomizer.RandomCatalogName(), total_sku:'4' }
    const store_name = 'Account B'
    const product_variant_1 = {product_name:'Tas pria', product_variant:'Selempang', product_sku:'TAS-S-43994', product_price:'', quantity:'1'}
    const product_variant_2 = {product_name:'Tas pria', product_variant:'Ransel', product_sku:'TAS-R-86587', product_price:'', quantity:'2'}
    const product_variant_3 = {product_name:'Jam tangan Wanita Casual', product_variant:'Ungu', product_sku:'JAM-U-76109', product_price:'', quantity:'3'}
    const product_variant_4 = {product_name:'Jam tangan Wanita Casual', product_variant:'Merah', product_sku:'JAM-M-68416', product_price:'', quantity:'1'}
    const recepient_data = {name: await randomizer.RandomName(), phone_number: await randomizer.RandomPhoneNumber(), address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
    const total_payment= '';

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
    await melakaCatalogPromotionBuyerCheckoutPage.validateTotalProductPriceOrder(product_variant_1, product_variant_2, product_variant_3, product_variant_4)
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(total_payment, product_variant_1, product_variant_2, product_variant_3, product_variant_4)
});

test('Check catalog checkout buyer recepient data validation ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const catalog_data = {catalog_name: 'Catalog checkout validation', total_sku:'1' ,url:'https://staging.melaka.io/catalog/561-catalog-checkout-validation',total_payment:'', order_id: ''};
    const store_name = 'Promotion Catalog 2'
    const product = {product_name:'Kompor Listrik', product_variant:'Kompor Listrik', product_sku:'KOM-Z-86749', product_price:'Rp 100.000', quantity:'1'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: await randomizer.RandomPhoneNumber(), address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}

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

test('Validate tnc on checkout buyer page ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const catalog_data = {catalog_name: 'Catalog checkout validation', total_sku:'1' ,url:'https://staging.melaka.io/catalog/561-catalog-checkout-validation',total_payment:'', order_id: ''};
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

test('Validate whatsapp link on catalog checkout payment buyer page ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const catalog_data = {catalog_name: 'Catalog checkout validation', total_sku:'1' ,url:'https://staging.melaka.io/catalog/561-catalog-checkout-validation',total_payment:'', order_id: ''};
    const store_name = 'Promotion Catalog 2'
    const product = {product_name:'Kompor Listrik', product_variant:'Kompor Listrik', product_sku:'KOM-Z-86749', product_price:'Rp 100.000', quantity:'1'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: await randomizer.RandomPhoneNumber(), address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}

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

test('Validate filter catalog promotion when user open oms from see order button ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:'promotion_catalog1@mail.com', password:'Testingdev123!'};
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
    
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click see order from catalog card
    await melakaCatalogPromotionPage.clickSeeOrder(catalog_data);
    // Filter order list based on melaka catalog promotion
    await myOrderPage.validateMelakaCatalogFilterInTheOrderList('Katalog Melaka')
});

test('Validate order list and order detail ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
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
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(total_payment, product_1, product_2, product_3, product_4)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click see order from catalog card
    await melakaCatalogPromotionPage.clickSeeOrder(catalog_data);
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Validate order card
    await myOrderPage.validateOrderCardMelakacatalog(total_payment, catalog_data, recepient_data,  product_1, product_2, product_3, product_4)
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, total_payment, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
});

test('Validate order status will change from unpaid to cancelled ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
    const store_name = 'ACCOUNT TESTING PROMOTION CATALOG 1'
    const product_1 = {product_name:'Jam Tangan Wanita', product_variant:'Merah', product_sku:'JAM-M-94407', product_price:'Rp 100.000', quantity:'2'};
    const product_2 = {product_name:'Jam Tangan Wanita', product_variant:'Ungu', product_sku:'JAM-U-21114', product_price:'Rp 100.000', quantity:'1'};
    const product_3 = {product_name:'Kaos Polos', product_variant:'Biru', product_sku:'KAO-B-37106', product_price:'Rp 50.000', quantity:'1'};
    const product_4 = {product_name:'Kaos Polos', product_variant:'Pink', product_sku:'KAO-P-22368', product_price:'Rp 50.000', quantity:'2'};
    const recepient_data = {name: await randomizer.RandomName(), phone_number: await randomizer.RandomPhoneNumber(), address:'Jl Garuda 1', city:'Kabupaten Bekasi', zip_code:'17510', notes:'Tolong dikirim secepatnya!'}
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
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Validate total payment
    await melakaCatalogPromotionBuyerPaymentPage.validateTotalPayment(total_payment, product_1, product_2, product_3, product_4)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click see order from catalog card
    await melakaCatalogPromotionPage.clickSeeOrder(catalog_data);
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

test('Validate default shipping fee section when the status promotion catalog melaka order is unpaid ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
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

test('Validate default payment method and shipping info section when the status promotion catalog melaka order is unpaid ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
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

test('Validate whatsapp button and order detail when shipping fee alrady inputted ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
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

test('Validate user can input and edit shipping feee and validate on order detail ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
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
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click see order from catalog card
    await melakaCatalogPromotionPage.clickSeeOrder(catalog_data);
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, total_payment, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
    // Input shipping fee value
    await myOrderPage.inputShippingFeeOnOrderDetail(shipping_fee)
    // Validate order detail after input shipping fee
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, total_payment, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
    // Edit shipping fee value
    await myOrderPage.editShippingFeeOnOrderDetail(new_shipping_fee)
    // Validate order detail after input shipping fee
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, total_payment, catalog_data, recepient_data, new_shipping_fee, product_1, product_2, product_3, product_4)
});

test('Validate user can change order from unpaid to completed ( tags: @melaka-regression-mcp-serial @melaka-smoke-test-parallel-mcp )', async ({page})=>
{
    const account = {email:process.env[env+'_ACCOUNT_PROMOTION_CATALOG1'], password:process.env[env+'_PASSWORD_PROMOTION_CATALOG1']}
    const catalog_data = {catalog_name: 'Melaka catalog product variant', total_sku:'4' ,url:'https://staging.melaka.io/catalog/587-melaka-catalog-product-variant',total_payment:'', order_id: '', status:'Menunggu Pembayaran'};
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
    // Click order now button on checkout catalog buyer page
    await melakaCatalogPromotionBuyerCheckoutPage.clickOrderNowButton()
    // Validate success order and get order id
    await melakaCatalogPromotionBuyerPaymentPage.getOrderId(catalog_data)
    // Go to login page
    await loginPage.goToLoginPage();
    // Login using verified email
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // access to melaka catalog promotion menu
    await homePage.goToMyPromotionMenu();
    await homePage.goToMelakaCatalogPromotionMenu();
    // Click see order from catalog card
    await melakaCatalogPromotionPage.clickSeeOrder(catalog_data);
    // Search order id
    await myOrderPage.searchOrder('Order Id', await catalog_data.order_id);
    // Click order detail
    await myOrderPage.clickSeeOrderDetailButton();
    // Input shipping fee value
    await myOrderPage.inputShippingFeeOnOrderDetail(shipping_fee)
    // Validate order detail after input shipping fee
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_unpaid, total_payment, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
    // Input payment method and shipping info
    await myOrderPage.inputPaymentMethodAndShippingDataOnOrderDetail(shipping_data);
    // // Validate order detail
    await myOrderPage.validateOrderDetailMelakacatalog(channel, shipping_data, status_order_complete, total_payment, catalog_data, recepient_data, shipping_fee, product_1, product_2, product_3, product_4)
});
