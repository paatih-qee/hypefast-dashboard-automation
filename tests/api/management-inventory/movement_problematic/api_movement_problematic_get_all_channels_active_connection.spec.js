const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const {MovementProblematicAPI} = require('../../../../utils/api/api-inventory/movement_problematic');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, masterProducts, password, akuna, productId, movementProblematic;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);
    movementProblematic = new MovementProblematicAPI(apiContext);

    // akuna is active connection to Tokopedia, Shopee and Tiktok
    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate movement problematic from all channels on active connection' +
    '(@api @api-inventory @api-inventory-movement-problematic @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await movementProblematic.getMovementProblematicAllChannels(cookies);
    await movementProblematic.assertMovementProblematicPayload(response);
});
