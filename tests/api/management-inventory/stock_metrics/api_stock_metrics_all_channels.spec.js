const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StockMetricsAPI} = require('../../../../utils/api/api-inventory/stock_metrics');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, password, akuna, stockMetrics;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stockMetrics = new StockMetricsAPI(apiContext);

    // akuna is active connection to Tokopedia, Shopee and Tiktok
    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate stock metrics all channels' +
    '(@api @api-inventory @api-inventory-stock-metrics @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await stockMetrics.getStockMetricsAllChannels(cookies);
    await stockMetrics.assertStockMetricsPayload(response);
});
