const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {ChannelCategoryAPI} = require('../../../../utils/api/api-inventory/channel_category');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, channelCategory, password, akunc;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    channelCategory = new ChannelCategoryAPI(apiContext);

    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test('Validate channel category tiktok on expired connection' +
    '(@api @api-inventory @api-inventory-channel-category @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelCategory.getChannelCategoryAllChannels(cookies, 'tiktok');
    await channelCategory.assertChannelCategoryPayload(response);
});
