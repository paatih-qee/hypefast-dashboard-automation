const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {DiscountAPI} = require('../../utils/api/api-marketing-promotion/discount');
let cookies;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new DiscountAPI(apiContext);
});

test('Promotion - Delete and End All Discount (tags : @api-delete-all-discount)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    const cookies = await login.loginViaAPI(email,password);
    await api.deleteAllScheduledDiscount(cookies);
    await api.endAllOngoingDiscount(cookies);
});