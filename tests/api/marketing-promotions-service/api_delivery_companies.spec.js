const {test, request} = require('@playwright/test');
const {DeliveryCompanyAPI} = require('../../../utils/api/api-marketing-promotion/delivery-companies');
const {SaasAPIBase} = require('../../../utils/api/SaasAPIBase');
const env = process.env.ENV;

let login, api, cookies

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new DeliveryCompanyAPI(apiContext);
    login = new SaasAPIBase(apiContext);
});

test('GET - List Delivery Companies ( @api-delivery-companies )', async ({request})=>
{
    const email = process.env[env+'_SAAS_DUMMY_USERNAME'];
    const password = process.env[env+'_SAAS_DUMMY_PASSWORD'];
    cookies = await login.loginViaAPI(email,password);
    await api.getDeliveryCompanies(cookies);
});