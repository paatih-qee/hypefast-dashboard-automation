const { expect } = require("@playwright/test");
const endpoint = '/inventory/master-products/sku-generator';

class SkuGeneratorAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async generateSkuProduct(cookies, product_name, variant_name){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                {
                "channel_name": product_name,
                "channel_type": variant_name,
                }
        });

        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async assertGenerateSkuProduct(response) {
        expect(response.status_code).toEqual(200);
        expect(response.message).toEqual('Success generate SKU!');
        expect(typeof response.data.sku).toEqual(typeof String());
    }
}
module.exports = {SkuGeneratorAPI}
