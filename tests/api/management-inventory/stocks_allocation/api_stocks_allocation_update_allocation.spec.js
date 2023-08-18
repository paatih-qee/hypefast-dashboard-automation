const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {AllocationAPI} = require('../../../../utils/api/api-inventory/allocationAPI');

let env= process.env, ENV = env.ENV, cookies = {}, response = {}
let apiContext, login, allocation, password, akunb;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    allocation = new AllocationAPI(apiContext);

    akunb = env[ENV + '_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_VOUCHER_PASSWORD'];

    cookies = await login.loginViaAPI(akunb, password);
});

test('Update stock allocation certain channel' +
    '(@api @api-inventory @api-inventory-allocation @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    // Update priority channel to be true
    response = await allocation.updateStockAllocation(cookies, 2518, true, 100);
    await allocation.assertUpdateStockAllocation(response);

    // Update priority channel to be false again
    response = await allocation.updateStockAllocation(cookies, 2518, false, 100);
    await allocation.assertUpdateStockAllocation(response);
});
