const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {MarketplaceConnectionAPI} = require('../../utils/api/api-marketplace-connection/marketplace-connection');

let apiContext, api, login, cookies, response

test.describe.configure({ mode: 'parallel' });

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new MarketplaceConnectionAPI(apiContext);
    cookies = new Object();
    response = new Object();
});

test('GET - User Marketplace Connection (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    const tokopedia = {channel:"tokopedia",shop_id:"14395233",shop_name:"SellerAPI-SaaS Staging",shop_url:"https://www.tokopedia.com/sellerapi-saasstaging",status:"connected"};
    const shopee = {channel:"shopee",shop_id:"859209688",shop_name:"Adii Shoptest",shop_url:"https://shopee.com/shop/859209688",status:"connected"}

    cookies = await login.loginViaAPI(email,password);
    response = await api.getMarketplaceConnection(cookies);
    await api.assertMarketplaceConnectionList(response);
    await api.assertConnectedtoMarketplace(response, shopee);
    await api.assertConnectedtoMarketplace(response, tokopedia);
});

test('POST - Generate Shopee Redirect URL (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'saprul@mail.com';
    const password = 'Testingdev123!';
    const auth_type = "authorization"
    const cancel_auth_type = "cancel_authorization"
    const wrong_type = "saprul_authorization"

    cookies = await login.loginViaAPI(email,password);
    response = await api.generateShopeeRedirectUL(cookies, auth_type);
    await api.assertValidRedirection(response,auth_type);
    response = await api.generateShopeeRedirectUL(cookies, cancel_auth_type);
    await api.assertValidRedirection(response,cancel_auth_type);
    response = await api.generateShopeeRedirectUL(cookies, wrong_type);
    await api.assertInvalidPTypeShopeeRedirectURL(response);
});

test('GET - Validate Tokopedia URL (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'saprul@mail.com';
    const password = 'Testingdev123!';
    const used_tokopedia_url = 'https://www.tokopedia.com/sellerapi-saasstaging';
    const tokopedia_url = 'https://www.tokopedia.com/tokokue';

    cookies = await login.loginViaAPI(email,password);
    response = await api.getTokopediaURLValidation(cookies, used_tokopedia_url);
    await api.assertTokopediaURLAlreadyUsed(response);
    response = await api.getTokopediaURLValidation(cookies, tokopedia_url);
    await api.assertValidTokopediaURL(response);
});
