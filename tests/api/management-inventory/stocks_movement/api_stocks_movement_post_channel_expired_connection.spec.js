const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMovementAPI} = require('../../../../utils/api/api-inventory/stocks_movement');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMovement, stocksMapping, masterProducts, password, akunc, productId1, productId2;
let map1= new Map(), map2 = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMovement = new StocksMovementAPI(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);

    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test.skip('Update stock in movement specific product of channel expired connection' +
    '(@api @api-inventory @api-inventory-stock-movement @expired)', async ({request})=>
{
    map1 = await masterProducts.searchProductValues(cookies, 'Valve Steam Deck 512 GB of storage');
    map1 = await masterProducts.getStockAndPriceBeforeStockIn(map1);
    productId1 = await masterProducts.getMasterVariantIdFromProductName(cookies, 'Valve Steam Deck 512 GB of storage');
    productId2 = await masterProducts.getMasterProductIdFromProductName(cookies, 'Valve Steam Deck 512 GB of storage');

    await stocksMovement.createStockInOneProductAllChannels(cookies, productId1, 1, 1000000);
    await masterProducts.validateQuantityAndPriceAfterStockIn(cookies, 'Valve Steam Deck 512 GB of storage', map1, 1, 1000000);
    await stocksMapping.assertAfterStockInTiktokConnectionOnlyButExpiredConnection(cookies, productId2, map1, 1)
});
