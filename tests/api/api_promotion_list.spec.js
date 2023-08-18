const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {PromotionListAPI} = require('../../utils/api/api-marketing-promotion/promotion_list');

let apiContext, api, login, cookies, email, password


test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new PromotionListAPI(apiContext);
    email = 'voucher_automation_test@mail.com';
    password = 'Testingdev123!';
    cookies = await login.loginViaAPI(email,password);
});

test('Promotion - GET Promotion List (tags : @api)', async ({request})=>
{
    await api.getPromotionListAPI(cookies);
});

test('Promotion - POST Sync Promotion List (tags : @api)', async ({request})=>
{
    await api.postMasterPromotionSync(cookies);
});