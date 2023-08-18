const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');

let  api, email, password;

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new SaasAPIBase(apiContext);
    email = 'seller_shopee@mail.com';
    password = 'Testingdev123!';
});

test('LoginViaAPI (@api )', async ({request})=>
{
    await api.loginViaAPI(email,password);
});