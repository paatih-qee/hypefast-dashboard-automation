const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../../../utils/api/api-inventory/master_products');
const {MovementProblematicAPI} = require('../../../../utils/api/api-inventory/movement_problematic');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, masterProducts, password, akunc, movementProblematic;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    masterProducts = new MasterProductsAPI(apiContext);
    movementProblematic = new MovementProblematicAPI(apiContext);

    // akunc is expired connection to Tiktok
    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test('Validate movement problematic from all channels on active connection' +
    '(@api @api-inventory @api-inventory-movement-problematic @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await movementProblematic.getMovementProblematicAllChannels(cookies);
    await movementProblematic.assertMovementProblematicPayload(response);
});
