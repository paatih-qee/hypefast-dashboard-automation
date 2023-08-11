const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {AllocationAPI} = require('../../../../utils/api/api-inventory/allocationAPI');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, allocation, password, akunb;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    allocation = new AllocationAPI(apiContext);

    akunb = env[ENV + '_SAAS_DASHBOARD_PROMOTION_VOUCHER_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akunb, password);
});

test('Validate active channel without tiktok, there are toko offline and shopee only ' +
    '(@api @api-inventory @api-inventory-allocation @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await allocation.getChannelTypeAllocationPriority(cookies);
    await allocation.assertActiveChannelMarketplaceIsTrue(response, 'offline store', 'shopee');
    await allocation.assertActiveChannelMarketplaceIsFalse(response, 'tokopedia', 'tiktok');
});
