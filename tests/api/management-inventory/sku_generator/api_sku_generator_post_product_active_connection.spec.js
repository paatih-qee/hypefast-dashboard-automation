const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {SkuGeneratorAPI} = require('../../../../utils/api/api-inventory/sku_generator');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, password, akuna, skuGenerator

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    skuGenerator = new SkuGeneratorAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Generate random SKU of product' +
    '(@api @api-inventory @api-inventory-sku-generator @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await skuGenerator.generateSkuProduct(cookies, 'botol 14082301 nosku abc', 'Hitam');
    await skuGenerator.assertGenerateSkuProduct(response);
});
