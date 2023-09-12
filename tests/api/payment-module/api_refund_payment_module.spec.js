const {test, request} = require('@playwright/test');
const {RefundsAPI} = require('../../../utils/api/api-payment-module/refundAPI');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');

let api, login

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new RefundsAPI(apiContext);
});


test('API - Create Refund Request ( @api-payment-refund)', async ({request})=>
{
    const email = process.env[process.env.ENV+'_PAYOR_CATALOG_USERNAME'];
    const password = process.env[process.env.ENV+'_PAYOR_CATALOG_PASSWORD'];
    const cookies = await login.loginViaAPI(email,password);
    await api.createRefunds(cookies);
});