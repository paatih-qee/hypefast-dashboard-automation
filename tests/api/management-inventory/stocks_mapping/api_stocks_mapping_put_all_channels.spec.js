const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMapping, password, akuna, productId;
let map = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Update stock mapping specific product of all channels' +
    '(@api @api-inventory-1 @api-inventory-stock-mapping @api-inventory-nightly-1 @api-inventory-smoke-1)', async ({request})=>
{
    // Auto Multi Ended 03, master_product_id 4240
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    // Update stock to 10 for a specific product
    await stocksMapping.updateStockMappingOneProductAllChannels(cookies, map, 10);
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4240, map);
    // Update again that stock to 20
    await stocksMapping.updateStockMappingOneProductAllChannels(cookies, map, 20);
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4240, map);
});
