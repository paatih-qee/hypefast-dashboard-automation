const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const {OrderShipmentAPI} = require('../../utils/api/api-marketing-promotion/order_shipment');

let apiContext1, loginPage, apiContext2, homePage, catalog, shipping
let saaSDashboard, melakaCatalogPromotionBuyerPage, melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage,
    melakaCatalogBuyerOrderTrackingPage, melakaCatalogBuyerDeliveryInfoPage,melakaCatalogBuyerShippingInfoPage, xenditPage, myOrderPage, env

test.describe.configure({ mode: 'parallel' });

// ytidak ada yang jalan karena transaksinya expired, jdi ga bisa pake statik data

test.beforeEach(async({page}, testInfo)=>
{
    console.log(`Running ${testInfo.title}`);
    console.log(`Worker : ${testInfo.parallelIndex}`);
    saaSDashboard = new SaaSDashboard(page);
    homePage = saaSDashboard.getHomePage();
    loginPage = saaSDashboard.getLoginPage();
    melakaCatalogPromotionBuyerPage = saaSDashboard.getMelakaCatalogPromotionBuyerPage();
    melakaCatalogPromotionBuyerCheckoutPage = saaSDashboard.getMelakaCatalogPromotionBuyerCheckoutPage();
    melakaCatalogPromotionBuyerPaymentPage = saaSDashboard.getMelakaCatalogPromotionBuyerPaymentPage();
    melakaCatalogBuyerOrderTrackingPage = saaSDashboard.getMelakaCatalogBuyerOrderTrackingPage();
    melakaCatalogBuyerDeliveryInfoPage = saaSDashboard.getMelakaCatalogBuyerDeliveryInfoPage();
    melakaCatalogBuyerShippingInfoPage = saaSDashboard.getMelakaCatalogBuyerShippingInfoPage();
    myOrderPage = saaSDashboard.getMyOrderPage();
    xenditPage = saaSDashboard.getXenditPage();

    env = process.env.ENV;
});

test('Validate online catalog buyer order tracking when waiting for payment ( tags: @catalog-ds )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'Ninja STANDARD';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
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

test('Validate buyer order tracking when expired ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_url = ''
    await melakaCatalogBuyerOrderTrackingPage.openOrderTrackingViaURL(order_url);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingExpired(order_data);
});

test('Validate online catalog buyer order tracking when waiting for shipment ( tags: @catalog-ds )', async ({page})=>
{
    const catalog_url = 'https://c.market.staging.melaka.io/3306-auto-catalog-discount-pecentage'
    const shop_info = {store_name:'TOKO CATALOG X',catalog_name:'Auto Catalog Discount Pecentage', total_sku:'3', total_product:'1'}
    const product_1 = {product_name:'Produk Catalog X', product_variant:'Merah', product_sku:'PRO-M-39980', product_price:'Rp 5.000', quantity:'1'};
    const product_2 = {product_name:'Produk Catalog X', product_variant:'Kuning', product_sku:'PRO-K-13227', product_price:'Rp 5.000', quantity:'2'};
    const product_3 = {product_name:'Produk Catalog X', product_variant:'Hijau', product_sku:'PRO-H-44468', product_price:'Rp 5.000', quantity:'2'};
    const parent_product = {product_name:'Produk Catalog X', product_variant:'-', product_sku:'-', product_price:'range-price',min_product_price:'5000', max_product_price:'5000', quantity:'5', variants:[product_1, product_2, product_3]};
    const address_info = {address:'Jl Garuda 1', province:'JAWA BARAT', city:'KOTA BEKASI', zipcode:'17111'}
    const recepient_data = {name: 'Catalog Buyer Auto', email:'catalog_buyer@sdet.com', phone: '081281337228', address:address_info}
    const shipping_option = 'Ninja STANDARD';
    const discount = 'Rp 0'
    let total_payment = 'Rp 0'
    // Open catalog buyer page
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(catalog_url)
    // Validate header catalog buyer page
    await melakaCatalogPromotionBuyerPage.validateDefaultCatalogBuyerPage(shop_info.store_name, shop_info.catalog_name, shop_info.total_sku);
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

test('Validate buyer order tracking when shipped ( tags: )', async ({page})=>
{
    const order_data = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingShipped(order_data);
});

test('Validate buyer order tracking delivered order details, accept order until completed ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderStatusDetails(order_status_details);
    await melakaCatalogBuyerOrderTrackingPage.completeOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCompleted(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderStatusDetails(order_status_details1);
});

test('Validate buyer order tracking and cancel order when waiting for payment ( tags: )', async ({page})=>
{
    const order_data = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPayment(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingWaitingForPayment(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateNoCancelButton();
});

test('Validate buyer order tracking and request cancel order when order waiting for shipment ( tags: )', async ({page})=>
{
    const order_data = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingWaitingForShipment(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
});

test('Validate buyer order tracking and request cancel order when order on shipping ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
});

test('Validate buyer order tracking and request cancel order when order delivered ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
});

test('Validate buyer contact customer services on order tracking ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_url = ''
    await melakaCatalogBuyerOrderTrackingPage.openOrderTrackingViaURL(order_url);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCompleted(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickHubungiCSButton();
    await melakaCatalogBuyerOrderTrackingPage.validateContactCSWhatsAppPlaceholder();
});

test('Validate buyer contact seller on order tracking ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_url = ''
    await melakaCatalogBuyerOrderTrackingPage.openOrderTrackingViaURL(order_url);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCompleted(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickHubungiSellerButton();
    await melakaCatalogBuyerOrderTrackingPage.validateContactSellerWhatsAppPlaceholder();
});

test('Validate accept request cancel order when order waiting for shipment ( tags: )', async ({page})=>
{
    const order_data = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingWaitingForShipment(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
    // handle accept cancel
});

test('Validate accept request cancel order when order on shipping ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
    // handle accept cancel
});

test('Validate accept request cancel order when order delivered ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
    // handle accept cancel
});

test('Validate reject request cancel order when order waiting for shipment ( tags: )', async ({page})=>
{
    const order_data = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingWaitingForShipment(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
    // handle reject cancel
});

test('Validate reject request cancel order when order on shipping ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
    // handle reject cancel
});

test('Validate reject request cancel order when order delivered ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_status_details = {}
    const order_status_details1 = {}
    // Copy catalog link via api
    apiContext1 = await request.newContext();
    login1 = new SaasAPIBase(apiContext1);
    catalog = new CatalogAPI(apiContext1);
    shipping = new OrderShipmentAPI(apiContext2)
    const cookies = await login1.loginViaAPI(await account.email,await account.password);

    await catalog.filterCatalogByCatalogName(cookies, await catalog_data.catalog_name, catalog_data);
    await melakaCatalogPromotionBuyerPage.openCatalogPromotionBuyer(await catalog_data.url);
    await melakaCatalogPromotionBuyerCheckoutPage.checkoutUntilPaid(order_data);
    await shipping.updateOrderDeliveryStatus('shipped');
    await shipping.updateOrderDeliveryStatus('delivered');
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingDelivered(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickCancelOrder();
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingCanceledOrder(order_data);
    await melakaCatalogBuyerOrderTrackingPage.clickRequestCancel();
    await myOrderPage.searchOrder('Order Id', order_id);
    await myOrderPage.validateOrderIsOnShippingDispute();
    // handle reject cancel
});

test('Validate seller canceled order from buyer when waiting for shipment ( tags: )', async ({page})=>
{
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate cancel validation for melaka catalog promotion order
    await myOrderPage.validateOrderIsOnWaitingForShipment();
    // handle cancel order
});

test('Validate seller can not cancel order from buyer when order on shipping ( tags: )', async ({page})=>
{
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate cancel validation for melaka catalog promotion order
    await myOrderPage.validateNoCancelButton();

});

test('Validate seller can not cancel order from buyer when order delivered ( tags: )', async ({page})=>
{
    // Login to Melaka dashboard
    await loginPage.loginWithCertainAccountToSaaSDashboard(account.email, account.password);
    // Go to my order page
    await homePage.goToMyOrderMenu();
    // Search order that have status created by order id
    await myOrderPage.searchOrder('Order Id', order_id_mcp_unpaid);
    // Validate cancel validation for melaka catalog promotion order
    await myOrderPage.validateNoCancelButton();
});