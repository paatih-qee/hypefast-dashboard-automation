const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products/sku/mapping?';

class SkuMappingAPI {
    min_last_purchase_price;
    max_last_purchase_price;
    total_variant_stock;
    total_stock;

    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getSkuMappingSpecificProductAllChannels(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + 'master_product_id=' + master_product_id, {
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

    async getSkuMappingAllChannels(cookies) {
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

    async assertSkuMappingPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());
        expect(typeof response.pagination.total_items).toEqual(typeof Number());
        expect(typeof response.pagination.per_page).toEqual(typeof Number());
        expect(typeof response.pagination.current_page).toEqual(typeof Number());
        expect(typeof response.pagination.total_page).toEqual(typeof Number());
        expect(typeof response.pagination.next_url).toEqual(typeof String());
        expect(typeof response.pagination.previous_url).toEqual(typeof String());
        expect(typeof response.pagination.from_item).toEqual(typeof Number());
        expect(typeof response.pagination.to_item).toEqual(typeof Number());
        expect(typeof response.pagination.sort).toEqual(typeof String());

        const total_product = response.data.length;
        for (let a = 0; a < total_product; a++)  {
            expect(typeof response.data[a].master_product_id).toEqual(typeof Number());
            expect(typeof response.data[a].product_name).toEqual(typeof String());
            expect(typeof response.data[a].product_sku).toEqual(typeof String());
            expect(typeof response.data[a].product_img).toEqual(typeof String());

            const total_channel = response.data[a].channel_product.length
            for (let b = 0; b < total_channel; b++) {
                expect(typeof response.data[a].channel_product[b].product_id).toEqual(typeof Number());
                expect(typeof response.data[a].channel_product[b].channel).toEqual(typeof String());
                expect(typeof response.data[a].channel_product[b].product_name).toContain(typeof String());
                expect(typeof response.data[a].channel_product[b].product_sku).toContain(typeof String());
                expect(typeof response.data[a].channel_product[b].marketplace_product_url).toContain(typeof String());
                expect(typeof response.data[a].channel_product[b].created_at).toContain(typeof String());
            }
        }
    }
}
module.exports = {SkuMappingAPI}
