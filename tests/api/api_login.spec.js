const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new SaasAPIBase(apiContext);
    email = 'seller_shopee@mail.com';
    password = 'Testingdev123!';
});

test.skip('LoginViaAPI (@api)', async ({request})=>
{
    await api.loginViaAPI(email,password);
});