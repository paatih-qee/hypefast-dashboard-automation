const {test, request} = require('@playwright/test');
const {SaaSDashboard} = require('../../pages/saas-dashboard/SaaSDashboard');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {CatalogAPI} = require('../../utils/api/api-marketing-promotion/catalog');
const {OrderShipmentAPI} = require('../../utils/api/api-marketing-promotion/order_shipment');

let apiContext1, login1, apiContext2, login2, catalog, shipping
let saaSDashboard, melakaCatalogPromotionBuyerPage, melakaCatalogPromotionBuyerCheckoutPage, melakaCatalogPromotionBuyerPaymentPage, myOrderPage, env

test.describe.configure({ mode: 'parallel' });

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
    myOrderPage = saaSDashboard.getMyOrderPage();

    env = process.env.ENV;
});

test('Validate buyer order tracking when waiting for payment ( tags: )', async ({page})=>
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
});

test('Validate buyer order tracking when expired ( tags: )', async ({page})=>
{
    const order_data = {}
    const order_url = ''
    await melakaCatalogBuyerOrderTrackingPage.openOrderTrackingViaURL(order_url);
    await melakaCatalogBuyerOrderTrackingPage.validateOrderTrackingExpired(order_data);
});

test('Validate buyer order tracking when waiting for shipment ( tags: )', async ({page})=>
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