const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {ChannelActiveCourierAPI} = require('../../../../utils/api/api-inventory/channel_active-courier');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, channelActiveCourier, password, akuna;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    channelActiveCourier = new ChannelActiveCourierAPI(apiContext);

    akuna = env[ENV + '_SAAS_DASHBOARD_PROMOTION_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_PROMOTION_PASSWORD'];

    cookies = await login.loginViaAPI(akuna, password);
});

test('Validate channel active courier tokopedia on active connection' +
    '(@api @api-inventory @api-inventory-channel-active-courier @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelActiveCourier.getChannelActiveCourierAllChannels(cookies, 'tokopedia');
    await channelActiveCourier.assertChannelActiveCourierPayload(response);
});

test('Validate channel active courier shopee on active connection' +
    '(@api @api-inventory @api-inventory-channel-active-courier @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelActiveCourier.getChannelActiveCourierAllChannels(cookies, 'shopee');
    await channelActiveCourier.assertChannelActiveCourierPayload(response);
});

test('Validate channel active courier tiktok on active connection' +
    '(@api @api-inventory @api-inventory-channel-active-courier @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelActiveCourier.getChannelActiveCourierAllChannels(cookies, 'tiktok');
    await channelActiveCourier.assertChannelActiveCourierPayload(response);
});
