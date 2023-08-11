const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const {StocksSummaryAPI} = require('../../../../utils/api/api-inventory/stocks_summary');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, masterProducts, password, akunc, stocksSummary;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);
    stocksSummary = new StocksSummaryAPI(apiContext);

    // akunc is expired connection to Tiktok
    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test('Validate stocks summary from all channels on expired connection' +
    '(@api @api-inventory @api-inventory-stocks-summary @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await stocksSummary.getStocksSummaryAllChannels(cookies);
    await stocksSummary.assertStocksSummaryPayload(response);
});
