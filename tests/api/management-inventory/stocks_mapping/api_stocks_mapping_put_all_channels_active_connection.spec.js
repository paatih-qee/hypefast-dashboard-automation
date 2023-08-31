const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMapping, password, akuna, productId;
let map = new Map(), map1 = new Map(), map2 = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Update stock mapping specific product of all channels active connection' +
    '(@api @api-inventory-1 @api-inventory-stock-mapping @api-inventory-nightly-1 @api-inventory-smoke-1)', async ({request})=>
{
    // Update stock to 50 for a specific product (auto multi ended 03, productId 4240)
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    await stocksMapping.updateStockMappingOneProductAllChannels(cookies, map, 50);
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4240, map);
    // Update again that stock to 60
    await stocksMapping.updateStockMappingOneProductAllChannels(cookies, map, 60);
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4240, map);
});

test('Update stock mapping sekaligus product of all channels' +
    '(@api @api-inventory-1 @api-inventory-stock-mapping @api-inventory-nightly-1 @api-inventory-smoke-1)', async ({request})=>
{
    // Update stock to 50 for a specific product (auto multi ended 03, productId 4240)
    map1 = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    map2 = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4214);

    await stocksMapping.updateStockMappingSekaligusProductAllChannels(cookies, map1, map2, 50);
    map1 = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    map2 = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4214);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4240, map1);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4214, map2);

    // Update again that stock to 60
    await stocksMapping.updateStockMappingSekaligusProductAllChannels(cookies, map1, map2, 60);
    map1 = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4240);
    map2 = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 4214);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4240, map1);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 4214, map2);
});
