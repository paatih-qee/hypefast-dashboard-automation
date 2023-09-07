const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMapping, password, akuna, productId, masterProducts;
let map = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate stocks all channels ' +
    '(@api @api-inventory @api-inventory-stock-mapping @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await stocksMapping.getAllStocksAllChannels(cookies);
    await stocksMapping.assertStockMappingPayload(response);
});

test('Validate specific stock all channels ' +
    '(@api @api-inventory @api-inventory-stock-mapping @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    productId = await masterProducts.getMasterProductIdFromProductName(cookies, 'Auto multi ended 03');
    response = await stocksMapping.getSpecificStockAllChannels(cookies, productId);
    await stocksMapping.assertStockMappingPayload(response);
});

test('Validate all channels from specific stock ' +
    '(@api @api-inventory-1 @api-inventory-stock-mapping @api-inventory-nightly-1 @api-inventory-smoke-1)', async ({request})=>
{
    productId = await masterProducts.getMasterProductIdFromProductName(cookies, 'Auto multi ended 03');
    response = await stocksMapping.validateAllChannelsFromStocks(cookies, productId);
    await stocksMapping.assertStockMappingPayload(response);
});

test('Validate stocks are exist and match from specific stock of all channels ' +
    '(@api @api-inventory-1 @api-inventory-stock-mapping @api-inventory-nightly-1 @api-inventory-smoke-1)', async ({request})=>
{
    productId = await masterProducts.getMasterProductIdFromProductName(cookies, 'Auto multi ended 03');
    map = await stocksMapping.validateStocksAreExistFromCertainProduct(cookies, productId);
    await stocksMapping.validateStocksAreMatchFromCertainProduct(cookies, productId, map);
});
