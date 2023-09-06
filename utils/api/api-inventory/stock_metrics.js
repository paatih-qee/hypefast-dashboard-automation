const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/stock-metrics';

class StockMetricsAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getStockMetricsAllChannels(cookies) {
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

    async getStockMetricsData(cookies) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        const apiResponse = await response.json();
        const jsonData = apiResponse.data;
        console.log(jsonData);
        return jsonData;
    }

    async assertStockMetricsPayload(response) {
        expect(response.status_code).toEqual(200);
        expect(typeof response.message).toEqual(typeof String());
        expect(typeof response.data.total_products).toEqual(typeof Number());
        expect(typeof response.data.total_stock).toEqual(typeof Number());
        expect(typeof response.data.out_of_stock).toEqual(typeof Number());
        expect(typeof response.data.low_stock).toEqual(typeof Number());
    }
}
module.exports = {StockMetricsAPI}
