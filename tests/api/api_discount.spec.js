const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {DiscountAPI} = require('../../utils/api/api-marketing-promotion/discount');

let apiContext, api, login, cookies, email, password;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new DiscountAPI(apiContext);
    email = 'geyof36738@upshopt.com';
    password = 'qwerty1234';
    cookies = await login.loginViaAPI(email,password);
});

test('Discount - GET Discount Details (tags : @api)', async ({request})=>
{
    await api.getDiscountDetails(cookies,'123');
});

test('Discount - GET Discount Product List (tags : @api)', async ({request})=>
{
    await api.getDiscountDetailsProductList(cookies,'1');
});

test('Voucher - E2E Discount (tags : @api)(?)', async ({request})=>
{
    const id = await api.createDiscount(cookies);
    await api.getDetailsDiscount(cookies,id);
    await api.editDetailsDiscount(cookies,id);
    await api.deleteDiscount(cookies,id);
    await api.getDiscountAlreadyDeleted(cookies,id);
});