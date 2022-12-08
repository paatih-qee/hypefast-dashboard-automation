const { expect } = require("@playwright/test");

class DiscountAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getDiscountDetails(cookies, discount_id){
    let endpoint = '/discounts/'+discount_id;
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

async getDiscountDetailsProductList(cookies, discount_id){
    let endpoint = '/discounts/'+discount_id+'/products';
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

async createDiscount(cookies){}

async getDetailsDiscount(cookies,id){}

async editDetailsDiscount(cookies,id){}

async deleteDiscount(cookies,id){}

async getDiscountAlreadyDeleted(cookies,id){}


}
module.exports = {DiscountAPI};