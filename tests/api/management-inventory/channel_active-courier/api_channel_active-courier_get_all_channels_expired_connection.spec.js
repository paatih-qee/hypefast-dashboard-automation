const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../../../utils/api/SaasAPIBase');
const {ChannelActiveCourierAPI} = require('../../../../utils/api/api-inventory/channel_active-courier');

let env= process.env, ENV = env.ENV, cookies = {}, response = {};
let apiContext, login, channelActiveCourier, password, akunc;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    channelActiveCourier = new ChannelActiveCourierAPI(apiContext);

    // akunc is expired connection to tiktok
    akunc = env[ENV + '_SAAS_DASHBOARD_EXPIRED_EMAIL'];
    password = env[ENV + '_SAAS_DASHBOARD_EXPIRED_PASSWORD'];

    cookies = await login.loginViaAPI(akunc, password);
});

test('Validate channel expired courier tiktok on active connection' +
    '(@api @api-inventory @api-inventory-channel-active-courier @api-inventory-nightly @api-inventory-smoke)', async ({request})=>
{
    response = await channelActiveCourier.getChannelActiveCourierAllChannels(cookies, 'tiktok');
    await channelActiveCourier.assertChannelActiveCourierPayload(response);
});
