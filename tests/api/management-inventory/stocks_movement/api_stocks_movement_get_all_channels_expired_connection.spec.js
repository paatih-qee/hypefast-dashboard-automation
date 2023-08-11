const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMovementAPI} = require('../../../../utils/api/api-inventory/stocks_movement');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMovement, stocksMapping, masterProducts, password, akuna, productId1, productId2;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMovement = new StocksMovementAPI(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate stock movement of specific product from all channels on expired connection' +
    '(@api @api-inventory @api-inventory-stock-movement @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    productId = await masterProducts.getMasterProductIdFromProductName(cookies, 'Valve Steam Deck Very Good Condition');
    response = await stocksMovement.getStocksMovementSpecificProductAllChannels(cookies, productId);
    await stocksMovement.assertStocksMappingPayload(response);
});

test('Validate stock movement from all channels on expired connection' +
    '(@api @api-inventory @api-inventory-stock-movement @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await stocksMovement.getStocksMovementAllChannels(cookies);
    await stocksMovement.assertStocksMappingPayload(response);
});
