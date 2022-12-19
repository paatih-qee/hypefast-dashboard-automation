const { expect } = require("@playwright/test");

class UserActionAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getUserActionSyncProductInfo(cookies){
    let endpoint = '/user-actions/sync-info/product';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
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

async assertSyncProductInfoData(apiResponse,data){
    expect(apiResponse.status_code).toEqual(200);
    expect(apiResponse.message).toEqual('Successfully get sync info');
    expect(apiResponse.data.sync_status).toEqual(data.sync_status);
    expect(typeof apiResponse.data.last_sync_date).toEqual(typeof String());
    expect(apiResponse.data.last_sync_date).not.toEqual('');
    expect(apiResponse.data.synced_product_channels).toEqual(data.synced_product_channels);
    expect(apiResponse.data.error_synced_channels.length).toEqual(0)
}
}
module.exports = {UserActionAPI};