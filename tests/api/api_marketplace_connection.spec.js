const {test, expect, request} = require('@playwright/test');
const {SaasAPIBase} = require('../../utils/api/SaasAPIBase');
const {MarketplaceConnectionAPI} = require('../../utils/api/api-marketplace-connection/marketplace-connection');

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    login = new SaasAPIBase(apiContext);
    api = new MarketplaceConnectionAPI(apiContext);
});

test('GET - User Marketplace Connection (tags : @api @api-get @mc-api)', async ({request})=>
{
    const email = 'akuna@mail.com';
    const password = 'Testingdev123!';
    const tokopedia = {channel:"tokopedia",shop_id:"14395233",shop_name:"SellerAPI-SaaS Staging",shop_url:"https://www.tokopedia.com/sellerapi-saasstaging",status:"connected"};
    const shopee = {channel:"shopee",shop_id:"859209688",shop_name:"Adii Shoptest",shop_url:"https://shopee.com/shop/859209688",status:"connected"}
    const cookies = await login.loginViaAPI(email,password);
    const response = await api.getMarketplaceConnection(cookies);

    await api.assertMarketplaceConnectionList(response);
    await api.assertConnectedtoMarketplace(response, shopee);
    await api.assertConnectedtoMarketplace(response, tokopedia);
});
