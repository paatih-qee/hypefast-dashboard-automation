const {test, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {MasterProductsAPI} = require('../../utils/api/api-marketing-promotion/master_products');

test.describe.configure({ mode: 'parallel' });

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new MasterProductsAPI(apiContext);
    let cookies = new Object();
    let response = new Object();
});

test('GET - User Marketplace Connection (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';

    cookies = await login.loginViaAPI(email,password);
    response = await api.getListMasterDataProducts(cookies);
    await api.assertSuccessfullyGetMasterProducts(response);
    await api.assertMasterProductsData(response);
    await api.assertPaginationMasterProductsFirstPage(response);
});
