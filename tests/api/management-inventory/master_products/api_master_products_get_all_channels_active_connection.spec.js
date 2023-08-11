const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const {StocksMappingAPI} = require('../../../../utils/api/api-inventory/stocks_mapping');
const {SkuMappingAPI} = require('../../../../utils/api/api-inventory/sku_mapping');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, masterProducts, password, akuna, productName, stocksMapping, skuMapping, productId;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);
    stocksMapping = new StocksMappingAPI(apiContext);
    skuMapping = new SkuMappingAPI(apiContext);

    // akuna is active connection to Tokopedia, Shopee and Tiktok
    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate master product of specific sku from all channels on active connection' +
    '(@api @api-inventory @api-inventory-master-products @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    productName = await stocksMapping.getFirstProductName(cookies);
    response = await masterProducts.getMasterProductSpecificSKUOfAllChannels(cookies, productName);
    await masterProducts.assertMasterProductPayload(response);
});

test('Validate master product of all sku on first page from all channels on active connection' +
    '(@api @api-inventory @api-inventory-master-products @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    productName = await stocksMapping.getFirstProductName(cookies);
    response = await masterProducts.getMasterProductOfAllChannels(cookies, productName);
    await masterProducts.assertMasterProductPayload(response);
});

test('Validate master product id from all channels on active connection' +
    '(@api @api-inventory @api-inventory-master-products @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    // productId of one auto grouped single smartphone case in shopee
    response = await masterProducts.getMasterProductIdOfAllChannels(cookies, 114576);
    await masterProducts.assertMasterProductIdPayload(response);

    // productId of one auto grouped single smartphone case in tokopedia
    response = await masterProducts.getMasterProductIdOfAllChannels(cookies, 114597);
    await masterProducts.assertMasterProductIdPayload(response);

    // productId of one auto grouped single smartphone case in tiktok
    response = await masterProducts.getMasterProductIdOfAllChannels(cookies, 196422);
    await masterProducts.assertMasterProductIdPayload(response);
});
