const {test, request} = require('@playwright/test');
const {TransactionHistoryAPI} = require('../../../utils/api/api-payment-module/transaction_historyAPI');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');

let api, login

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new TransactionHistoryAPI(apiContext);
});


test('API - Get transactions history ( @api-payment-trx-history )', async ({request})=>
{
    const email = process.env[process.env.ENV+'_PAYOR_CATALOG_USERNAME'];
    const password = process.env[process.env.ENV+'_PAYOR_CATALOG_PASSWORD'];
    const cookies = await login.loginViaAPI(email,password);
    await api.getBalanceHistory(cookies);
});