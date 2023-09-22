const { expect } = require("@playwright/test");
const {listDeliveryCompanies} = require('../../../helper/data-object/dataObject');
const env = process.env.ENV;

class DeliveryCompanyAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getDeliveryCompanies(cookies){
    let array_of_delivery_companies= listDeliveryCompanies();
    let endpoint = '/deliveries/delivery-companies';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });

    let apiResponse =  await response.json();
    console.log('response: '+ JSON.stringify(apiResponse));

    expect(response.status()).toEqual(200);
    expect(apiResponse.message).toEqual('Successfully get deliveries companies');
    expect(apiResponse.data).toMatchObject(array_of_delivery_companies);
}

}
module.exports = {DeliveryCompanyAPI};