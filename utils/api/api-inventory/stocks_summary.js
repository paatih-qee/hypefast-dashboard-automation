const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products/stocks/summary?';

class StocksSummaryAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getStocksSummaryAllChannels(cookies) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1, {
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

    async assertStocksSummaryPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());
        expect(typeof response.data.product_total).toEqual(typeof Number());
        expect(typeof response.data.inventory_value).toEqual(typeof Number());
        expect(typeof response.data.total_stock).toEqual(typeof Number());
    }
}
module.exports = {StocksSummaryAPI}
