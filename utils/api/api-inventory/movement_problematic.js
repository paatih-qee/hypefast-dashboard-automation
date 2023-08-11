const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products/stocks/movement/problematic?';

class MovementProblematicAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getMovementProblematicAllChannels(cookies, master_product_id) {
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

    async assertMovementProblematicPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());

        const problematic_channel = response.data.problematic_channel.length;
        for (let a = 0; a < problematic_channel; a++) {
            expect(typeof response.data.problematic_channel[a]).toEqual(typeof String());
        }

        const items = response.data.items;
        if (items !== null) {
            for (let a = 0; a < items.length; a++) {
                expect(typeof response.data.items[a].master_product_id).toEqual(typeof Number());
                expect(typeof response.data.items[a].product_name).toContain(typeof String());
                expect(typeof response.data.items[a].product_sku).toContain(typeof String());
                expect(typeof response.data.items[a].product_img).toContain(typeof String());
                expect(typeof response.data.items[a].is_single_item).toContain(typeof Boolean());
                expect(typeof response.data.items[a].total_allocated_stock).toContain(typeof Number());

                const variant = response.data.items[a].variant.length
                for (let b = 0; b < variant; b++) {
                    expect(typeof response.data.items[a].variant[b].master_product_variant_id).toEqual(typeof Number());
                    expect(typeof response.data.items[a].variant[b].variant_name).toContain(typeof String());
                    expect(typeof response.data.items[a].variant[b].variant_img).toContain(typeof String());
                    expect(typeof response.data.items[a].variant[b].variant_sku).toContain(typeof String());
                    expect(typeof response.data.items[a].variant[b].is_problematic_stock).toContain(typeof Boolean());
                    expect(typeof response.data.items[a].variant[b].allocated_stock).toContain(typeof Number());
                    expect(typeof response.data.items[a].variant[b].max_diff_stock).toContain(typeof Number());
                }
            }
        }
    }
}
module.exports = {MovementProblematicAPI: MovementProblematicAPI}
