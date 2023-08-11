const { expect } = require("@playwright/test");
const endpoint1 = '/promotions/products?channels=';

class PromotionsProductsAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getPromotionsProductsAllChannels(cookies, channel) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + channel, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);
        console.log(jsonData)
        return apiResponse;
    }

    async assertPromotionsProductsPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());
    }
}
module.exports = {PromotionsProductsAPI}
