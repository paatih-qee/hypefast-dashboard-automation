const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const randomizer = require('../../../../helper/randomizer_user_saas');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, password, akunb, masterProducts, productName, sku, productId;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);

    akunb = env[ENV + '_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    cookies = await login.loginViaAPI(akunb, password);
});

test('Post Create Product to Melaka and Shopee (@api @api-inventory @api-inventory-master-products)', async ({request})=>
{
    // Create product to Melaka
    productName = await randomizer.RandomChar();
    sku = await randomizer.RandomSku();
    response = await masterProducts.createMelakaProduct(cookies, productName, sku, 100, 1, 100000, 100, false, 1);
    await masterProducts.assertCreateMelakaProduct(response);

    // Create related Melaka product to Shopee
    productId = await masterProducts.getMasterProductIdFromProductName(cookies, productName);
    response = await masterProducts.createProductToMarketplace(cookies, productId, 'shopee', 100000, 100, 100077, 8002)
    await masterProducts.assertCreateProductToMarketplace(response);
});

// akunb usually not connect to Tokopedia
test.skip('Post Create Product to Melaka and Tokopedia (@api @api-inventory @api-inventory-master-products)', async ({request})=>
{
    // Create product to Melaka
    productName = await randomizer.RandomChar();
    sku = await randomizer.RandomSku();
    response = await masterProducts.createMelakaProduct(cookies, productName, sku, 100, 1, 100000, 100, false, 1);
    await masterProducts.assertCreateMelakaProduct(response);

    // Create related Melaka product to Shopee
    productId = await masterProducts.getMasterProductIdFromProductName(cookies, productName);
    await masterProducts.createProductToMarketplace(cookies, productId, 'tokopedia', 100000, 100, 69, '')
});
