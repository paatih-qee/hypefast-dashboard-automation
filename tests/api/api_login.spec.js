const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('./../../utils/api-utils/SaasAPIBase');

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new SaasAPIBase(apiContext);
    email = 'geyof36738@upshopt.com';
    password = 'qwerty1234';
});

test.skip('LoginViaAPI (@api)', async ({request})=>
{
    await api.loginViaAPI(email,password);
});