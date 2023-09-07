const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');
const {OrderAPI} = require('../../../utils/api/api-marketing-promotion/delivery-providers');
const randomizer = require('../../../helper/randomizer_user_saas')

let apiContext, login, cookies, order, response

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    order = new OrderAPI(apiContext);
    cookies = new Object();
    response = new Object();
});

test('Order - GET Delivery providers ( tags : @api @order @delivery_provider )', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Get delivery providers
    response = await order.getDdeliveryProviders(cookies);
    // Assert successfully get delivery provider
    await order.assertSuccessfullyGetDeliveryProvider(response);
    // Assert content data type of delivery provider
    await order.assertDataTypeContentOfDeliveryProvider(response);
});

test('Order - GET Melaka market courier with tracking url ( tags : @api @order @delivery_provider )', async ({request})=>
{
    const email = 'akunamelakamarket@mail.com';
    const password = 'Testingdev123!';
    
    // Login to melaka dashboard
    cookies = await login.loginViaAPI(email,password);
    // Get Melaka market courier with tracking url
    response = await order.getMelakaMarketCourierWithTrackingUrl(cookies);
    // Assert successfully get Melaka market courier with tracking url
    await order.assertSuccessfullyGetMelakaMarketCourierWithTrackingUrl(response);
    // Assert content data type of Melaka market courier with tracking url
    await order.assertDataTypeContentOfMelakaMarketCourierWithTrackingUrl(response);
});



