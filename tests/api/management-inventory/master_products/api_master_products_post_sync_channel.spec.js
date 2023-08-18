const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, password, akuna, masterProduct;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProduct = new MasterProductsAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Sync Channel Product' +
    '(@api @api-inventory @api-inventory-master-products @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await masterProduct.syncChannelProduct(cookies, 'tokopedia', 'shopee', 'tiktok');
    await masterProduct.assertSyncChannelProduct(response);
});
