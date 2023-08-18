const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {StocksMovementAPI} = require('../../../../utils/api/api-inventory/stocks_movement');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, stocksMovement, stocksMapping, masterProducts, password, akuna;
let map1= new Map(), map2 = new Map();

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    stocksMovement = new StocksMovementAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Update stock movement cost of goods' +
    '(@api @api-inventory @api-inventory-stock-movement @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await stocksMovement.updateStockMovementCostOfGoods(cookies, 100000, 2636, 104919);
    await stocksMovement.assertUpdateStockMovementCostOfGoods(response);
});
