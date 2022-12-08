const { expect } = require("@playwright/test");

class PromotionListAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getPromotionListAPI(cookies){
    let endpoint = '/master-promotions';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

async postMasterPromotionSync(cookies){
    let endpoint = '/master-promotions/syncs';
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toBe(200);
}

}
module.exports = {PromotionListAPI};