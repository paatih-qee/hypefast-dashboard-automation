const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {PromotionsProductsAPI} = require('../../../../utils/api/api-inventory/promotions_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, password, akunc, promotionsProducts;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    promotionsProducts = new PromotionsProductsAPI(apiContext);

    // akuna is expired connection to Tiktok
    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test('Validate promotions products from all channels on expired connection' +
    '(@api @api-inventory @api-inventory-promotions-products @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    // Validate promotions products from channel tiktok
    response = await promotionsProducts.getPromotionsProductsAllChannels(cookies, 'tiktok');
    await promotionsProducts.assertPromotionsProductsPayload(response);
});
