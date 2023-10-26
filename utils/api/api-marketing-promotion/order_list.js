const { expect } = require("@playwright/test");
const env = process.env.ENV;

class OrderAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getSpesificOrderId(cookies, order_no, payment_data){
    let endpoint = '/orders?search_type=order_no&search='+order_no;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('URL Get Spesific Order Id : '+ process.env.MARKETING_API_BASE_URL + endpoint);
    // assertion
    expect.soft(response.status()).toEqual(200);
    // Get order no numeric
    payment_data.no_order_numeric = apiResponse.data.orders[0].id    
    
    return apiResponse
}

}
module.exports = {OrderAPI};
