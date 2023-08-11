const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMapping, password, akunc, productId;
let map = new Map(), map1 = new Map(), map2 = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);

    akunc = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test.skip('Update stock mapping specific product of tiktok expired connection' +
    '(@api @api-inventory @api-inventory-stock-mapping)', async ({request})=>
{
    // Update stock to 1 for a specific product (Valve Steam Deck 512 GB of storage, productId 5788)
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 5788);
    await stocksMapping.updateStockMappingOneProductAllChannels(cookies, map, 1);
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 5788);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 5788, map);
    // Update again that stock to 2
    await stocksMapping.updateStockMappingOneProductAllChannels(cookies, map, 2);
    map = await stocksMapping.getVariantChannelStockAndProblematicStock(cookies, 5788);
    await stocksMapping.assertSpecificStockAfterUpdated(cookies, 5788, map);
});
