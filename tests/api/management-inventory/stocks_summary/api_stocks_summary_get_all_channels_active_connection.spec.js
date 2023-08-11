const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const {StocksSummaryAPI} = require('../../../../utils/api/api-inventory/stocks_summary');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, masterProducts, password, akuna, stocksSummary;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);
    stocksSummary = new StocksSummaryAPI(apiContext);

    // akuna is active connection to Tokopedia, Shopee and Tiktok
    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate stocks summary from all channels on active connection' +
    '(@api @api-inventory @api-inventory-stocks-summary @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await stocksSummary.getStocksSummaryAllChannels(cookies);
    await stocksSummary.assertStocksSummaryPayload(response);
});
