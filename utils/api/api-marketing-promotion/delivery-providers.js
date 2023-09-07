const { expect } = require("@playwright/test");
const env = process.env.ENV;

class OrderAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getDdeliveryProviders(cookies){
    let endpoint = '/api/order/deliveries/delivery-providers';
    this.env = process.env.ENV;
    let response = await this.apiContext.get(process.env[this.env+'_SAAS_DASHBOARD_URL'] + endpoint,{
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('URL Delivery Providers : '+ process.env[this.env+'_SAAS_DASHBOARD_URL'] + endpoint);
    console.log('Response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(200);
    
    return apiResponse
}

async assertSuccessfullyGetDeliveryProvider(deliveryProviderResponse){
    expect(deliveryProviderResponse.status_code).toEqual(200);
    expect(deliveryProviderResponse.message).toEqual('Delivery providers retrieved');
}

async assertDataTypeContentOfDeliveryProvider(deliveryProviderResponse) {
    // Assert data type list of delivery providers
    const get_delivery_providers = (deliveryProviderResponse.data.providers).length;
    for (let y = 0; y < get_delivery_providers; y++)  {
        expect(typeof deliveryProviderResponse.data.providers[y].id).toEqual(typeof Number());
        expect(typeof deliveryProviderResponse.data.providers[y].name).toEqual(typeof String());
        expect(typeof deliveryProviderResponse.data.providers[y].category).toEqual(typeof String());
        expect(typeof deliveryProviderResponse.data.providers[y].logo_url).toEqual(typeof String());
    }
}

async getMelakaMarketCourierWithTrackingUrl(cookies) {
    let endpoint = '/api/order/deliveries/melaka-market/courier-mapping';
    this.env = process.env.ENV;
    let response = await this.apiContext.get(process.env[this.env+'_SAAS_DASHBOARD_URL'] + endpoint,{
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let apiResponse = await response.json();
    console.log('URL Melaka Market Courier With Tracking Url : '+ process.env[this.env+'_SAAS_DASHBOARD_URL'] + endpoint);
    console.log('Response: '+ JSON.stringify(apiResponse));
    // assertion
    expect.soft(response.status()).toEqual(200);
    
    return apiResponse
}

async assertSuccessfullyGetMelakaMarketCourierWithTrackingUrl(melakaMarketCourierResponse){
    expect(melakaMarketCourierResponse.status_code).toEqual(200);
}

async assertContentOfmelakaMarketCourierNotNull(melakaMarketCourierResponse) {
    expect(melakaMarketCourierResponse.status_code).not.toEqual(null);
    // Assert list of melaka market courier
    const get_melaka_market_courier = (melakaMarketCourierResponse.data).length;
    for (let y = 0; y < get_melaka_market_courier; y++)  {
        expect(melakaMarketCourierResponse.data[y].courier_name).not.toEqual(null);
        expect(melakaMarketCourierResponse.data[y].tracking_url).not.toEqual(null);
        expect(melakaMarketCourierResponse.data[y].is_add_awb).not.toEqual(null);
    }
}

async assertDataTypeContentOfMelakaMarketCourierWithTrackingUrl(melakaMarketCourierResponse) {
    expect(melakaMarketCourierResponse.status_code).not.toEqual(null);
    // Assert list of melaka market courier
    const get_melaka_market_courier = (melakaMarketCourierResponse.data).length;
    for (let y = 0; y < get_melaka_market_courier; y++)  {
        expect(typeof melakaMarketCourierResponse.data[y].courier_name).toEqual(typeof String());
        expect(typeof melakaMarketCourierResponse.data[y].tracking_url).toEqual(typeof String());
        expect(typeof melakaMarketCourierResponse.data[y].is_add_awb).toEqual(typeof Boolean());
    }
}

}
module.exports = {OrderAPI};
