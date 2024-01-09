const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMovementAPI} = require('../../../../utils/api/api-inventory/stocks_movement');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMovement, stocksMapping, masterProducts, password, akuna, productId1, productId2;
let map1= new Map(), map2 = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMovement = new StocksMovementAPI(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Update last purchase price when stock in movement specific product of all channels' +
    '(@api @api-inventory @api-inventory-stock-movement @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    productId1 = await masterProducts.getMasterVariantIdFromProductName(cookies, 'auto multi ended 03');
    await stocksMovement.createStockInOneProductAllChannels(cookies, productId1, 1, 100000);
    await masterProducts.validateQuantityAndPriceAfterStockIn(cookies, 'auto multi ended 03', 1, 100000);
});

test('Update last purchase price stock in movement multi product of all channels' +
    '(@api @api-inventory @api-inventory-stock-movement @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    productId1 = await masterProducts.getMasterVariantIdFromProductName(cookies, 'auto multi ended 02');
    productId2 = await masterProducts.getMasterVariantIdFromProductName(cookies, 'auto multi ended 03');

    await stocksMovement.createStockInMultiProductAllChannels(cookies, productId1, productId2,1, 100000);
    await masterProducts.validateQuantityAndPriceAfterStockIn(cookies, 'auto multi ended 02', 1, 100000);
    await masterProducts.validateQuantityAndPriceAfterStockIn(cookies, 'auto multi ended 03', 1, 100000);
});
