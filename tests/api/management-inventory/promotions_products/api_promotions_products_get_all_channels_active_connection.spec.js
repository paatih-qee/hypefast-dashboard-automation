const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {PromotionsProductsAPI} = require('../../../../utils/api/api-inventory/promotions_products');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, password, akuna, promotionsProducts;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    promotionsProducts = new PromotionsProductsAPI(apiContext);

    // akuna is active connection to Tokopedia, Shopee and Tiktok
    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate promotions products from all channels on active connection' +
    '(@api @api-inventory @api-inventory-promotions-products @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    // Validate promotions products from channel tokopedia
    response = await promotionsProducts.getPromotionsProductsAllChannels(cookies, 'tokopedia');
    await promotionsProducts.assertPromotionsProductsPayload(response);

    // Validate promotions products from channel shopee
    response = await promotionsProducts.getPromotionsProductsAllChannels(cookies, 'shopee');
    await promotionsProducts.assertPromotionsProductsPayload(response);

    // Validate promotions products from channel tiktok
    response = await promotionsProducts.getPromotionsProductsAllChannels(cookies, 'tiktok');
    await promotionsProducts.assertPromotionsProductsPayload(response);
});
