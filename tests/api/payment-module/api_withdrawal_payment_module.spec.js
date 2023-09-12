const {test, request} = require('@playwright/test');
const {WithdrawalsAPI} = require('../../../utils/api/api-payment-module/withdrawalsAPI');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');

let api, login

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new WithdrawalsAPI(apiContext);
});


test('API - Create Withdrawal Request ( @api-payment-withdraw)', async ({request})=>
{
    const email = process.env[process.env.ENV+'_PAYOR_CATALOG_USERNAME'];
    const password = process.env[process.env.ENV+'_PAYOR_CATALOG_PASSWORD'];
    const cookies = await login.loginViaAPI(email,password);
    await api.createWithdrawalsRequest(cookies);
});