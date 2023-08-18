const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const {SkuMappingAPI} = require('../../../../utils/api/api-inventory/sku_mapping');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, masterProducts, password, akunc, skuMapping;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);
    skuMapping = new SkuMappingAPI(apiContext);

    // akunc is expired connection to Tiktok
    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test('Validate sku mapping of specific product from all channels on expired connection' +
    '(@api @api-inventory @api-inventory-sku-mapping @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    var productId = await masterProducts.getMasterProductIdFromProductName(cookies, 'Valve Steam Deck Very Good Condition');
    var response = await skuMapping.getSkuMappingSpecificProductAllChannels(cookies, productId);
    await skuMapping.assertSkuMappingPayload(response);
});

test('Validate sku mapping from all channels on expired connection' +
    '(@api @api-inventory @api-inventory-sku-mapping @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    var response = await skuMapping.getSkuMappingAllChannels(cookies);
    await skuMapping.assertSkuMappingPayload(response);
});
