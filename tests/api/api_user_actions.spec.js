const {test, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {UserActionAPI} = require('../../utils/api/api-marketing-promotion/user_action');

test.describe.configure({ mode: 'parallel' });

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new UserActionAPI(apiContext);
    let cookies = new Object();
    let response = new Object();
});

test('GET - User Actions for Product Sync Info (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    const sync_info_data = {sync_status:'done',last_sync_date:'2022-12-08T21:54:29+00:00',synced_product_channels: ['tokopedia','shopee'],error_synced_channels: []}

    cookies = await login.loginViaAPI(email,password);
    response = await api.getUserActionSyncProductInfo(cookies);
    await api.assertSyncProductInfoData(response,sync_info_data);
});
