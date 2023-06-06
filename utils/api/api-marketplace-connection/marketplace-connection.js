const { expect } = require("@playwright/test");

class MarketplaceConnectionAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getMarketplaceConnection(cookies){
    let endpoint = '/marketplace-connections';
    let response = await this.apiContext.get(process.env.MARKETPLACE_CONNECTION_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));
    expect(response.status()).toEqual(200);
    expect(apiResponse.message).toEqual('Get marketplace connection list success!');

    return apiResponse
}
async assertMarketplaceConnectionList(apiResponse){
    // assertion data type
    expect(typeof apiResponse.data[0].id).toEqual(typeof Number());
    expect(typeof apiResponse.data[0].channel).toEqual(typeof String());
    expect(typeof apiResponse.data[0].shop_id).toEqual(typeof String());
    expect(typeof apiResponse.data[0].shop_name).toEqual(typeof String());
    expect(typeof apiResponse.data[0].shop_url).toEqual(typeof String());
    expect(typeof apiResponse.data[0].status).toEqual(typeof String());
    expect(typeof apiResponse.data[0].is_notify).toEqual(typeof Boolean());
}

async assertConnectedtoMarketplace(apiResponse,shop_details){
    let  index = -1;
    const state = apiResponse.data.map(function(o) { return o.status; });
    const indexes = state.reduce((r, n, i) => { n === 'connected' && r.push(i); return r;}, []);
    for (var i=0; i<indexes.length;i++){
        if ( apiResponse.data[indexes[i]].channel == shop_details.channel ) {
            index = indexes[i];
            break;
        }
    }
    console.log(apiResponse.data[index]);
    expect(apiResponse.data[index].channel).toEqual(await shop_details.channel);
    expect(apiResponse.data[index].shop_id).toEqual(await shop_details.shop_id);
    expect(apiResponse.data[index].shop_name).toEqual(await shop_details.shop_name);
    expect(apiResponse.data[index].shop_url).toEqual(await shop_details.shop_url);
    expect(apiResponse.data[index].status).toEqual(await shop_details.status);
}

async generateShopeeRedirectUL(cookies,auth_type){
    let endpoint = '/marketplace-connections/shopee/redirect-url';
    let response = await this.apiContext.post(process.env.MARKETPLACE_CONNECTION_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        },
        data: {
            'type': auth_type
        }

    });
    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    return apiResponse
}

async assertValidRedirection(apiResponse,auth_type){
    if (auth_type.includes('cancel')){
        expect(apiResponse.data.url.includes('https://partner.shopeemobile.com//api/v2/shop/cancel_auth_partner?partner_id=2004764&timestamp=')).toBeTruthy();
    } else {
        expect(apiResponse.data.url.includes('https://partner.shopeemobile.com//api/v2/shop/auth_partner?partner_id=2004764&timestamp=')).toBeTruthy();
    }
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('success generate authorization link');
    expect(apiResponse.data.url.includes('&sign=')).toBeTruthy();
    expect(apiResponse.data.url.includes('redirect='+process.env[this.env+'_SAAS_DASHBOARD_URL']+'/account/marketplace-connections')).toBeTruthy();
}

async assertInvalidPTypeShopeeRedirectURL(apiResponse){
    expect(apiResponse.status_code).toEqual(400);
    expect(apiResponse.message).toEqual('cannot accept requested parameter');
    expect(apiResponse.error_code).toEqual(1001);
}

async getTokopediaURLValidation(cookies, url){
    let endpoint = '/marketplace-connections/tokopedia/validation?tokopedia_url='+url;
    let response = await this.apiContext.get(process.env.MARKETPLACE_CONNECTION_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));
    return apiResponse
}

async assertValidTokopediaURL(apiResponse){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Valid tokopedia shop url!');
}

async assertTokopediaURLAlreadyUsed(apiResponse){
    expect(apiResponse.status_code).toEqual(409);
    expect(apiResponse.error_code).toEqual(1024);
    expect(apiResponse.message).toEqual('error because duplicate record in database');
}
}
module.exports = {MarketplaceConnectionAPI};