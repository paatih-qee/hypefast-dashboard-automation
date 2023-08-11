const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {ChannelCategoryAPI} = require('../../../../utils/api/api-inventory/channel_category');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, channelCategory, password, akuna;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    channelCategory = new ChannelCategoryAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate channel category tokopedia on active connection' +
    '(@api @api-inventory @api-inventory-channel-category @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelCategory.getChannelCategoryAllChannels(cookies, 'tokopedia');
    await channelCategory.assertChannelCategoryPayload(response);
});

test('Validate channel category shopee on active connection' +
    '(@api @api-inventory @api-inventory-channel-category @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelCategory.getChannelCategoryAllChannels(cookies, 'shopee');
    await channelCategory.assertChannelCategoryPayload(response);
});

test('Validate channel category tiktok on active connection' +
    '(@api @api-inventory @api-inventory-channel-category @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelCategory.getChannelCategoryAllChannels(cookies, 'tiktok');
    await channelCategory.assertChannelCategoryPayload(response);
});
