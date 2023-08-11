const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products?search=';
const endpoint2 = '/master-products/';
let obj;
let map = new Map();

class MasterProductsAPI {
    min_last_purchase_price;
    max_last_purchase_price;
    total_variant_stock;
    total_stock;

    constructor(apiContext) {
        this.apiContext = apiContext
    }

    // Recursive function to get selected keys and values from an object (including nested objects)
    function
    getAllKeysAndValues(obj) {
        const entries = Object.entries(obj);
        return entries.reduce((acc, [key, value]) => {
            if (typeof value === 'object' && value !== null) {
                const nestedEntries = this.getAllKeysAndValues(value);
                return [...acc, ...nestedEntries];
            } else {
                return [...acc, [key, value]];
            }
        }, []);
    };

    async searchProductValues(cookies, search_product) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + search_product, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);
        obj = JSON.parse(jsonData);

        map = new Map(this.getAllKeysAndValues(obj));
        console.log(map)
        return map;
    }

    async getMasterProductIdFromProductName(cookies, search_product) {
        map = await this.searchProductValues(cookies, search_product);
        console.log(map.get('master_product_id'));
        return map.get('master_product_id');
    }

    async getMasterVariantIdFromProductName(cookies, search_product) {
        map = await this.searchProductValues(cookies, search_product);
        console.log(map.get('master_variant_id'));
        return map.get('master_variant_id');
    }

    async getStockAndPriceBeforeStockIn(map) {
        map = new Map([
            ['min_last_purchase_price', map.get('min_last_purchase_price')],
            ['max_last_purchase_price', map.get('max_last_purchase_price')],
            ['total_variant_stock', map.get('total_variant_stock')],
            ['total_stock', map.get('total_stock')],
        ]);
        console.log(map);
        return map;
    }

    async validateQuantityAndPriceAfterStockIn(cookies, search_product, map, quantity, price) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + search_product, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        const apiResponse = await response.json();
        console.log(apiResponse);

        expect(apiResponse.data[0].min_last_purchase_price).toEqual(price);
        expect(apiResponse.data[0].max_last_purchase_price).toEqual(price);
        expect(apiResponse.data[0].total_variant_stock).toEqual(map.get('total_variant_stock') + quantity);
        expect(apiResponse.data[0].variant[0].total_stock).toEqual(map.get('total_stock') + quantity);
    }

    async getMasterProductSpecificSKUOfAllChannels(cookies, search_product) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + search_product, {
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

    async getMasterProductOfAllChannels(cookies, search_product) {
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

    async getMasterProductIdOfAllChannels(cookies, product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint2 + product_id, {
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

    async assertMasterProductPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());
        expect(typeof response.metadata.has_problematic_stock).toEqual(typeof Boolean());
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
            expect(typeof response.data[a].last_stock_in_at).toEqual(typeof String());
            expect(typeof response.data[a].last_stock_out_at).toEqual(typeof String());
            expect(typeof response.data[a].min_last_purchase_price).toEqual(typeof Number());
            expect(typeof response.data[a].max_last_purchase_price).toEqual(typeof Number());
            expect(typeof response.data[a].is_single_item).toEqual(typeof Boolean());
            expect(typeof response.data[a].total_variant_stock).toEqual(typeof Number());

            const total_variant = response.data[a].variant.length
            for (let b = 0; b < total_variant; b++) {
                expect(typeof response.data[a].variant[b].master_variant_id).toEqual(typeof Number());
                expect(typeof response.data[a].variant[b].variant_name).toEqual(typeof String());
                expect(typeof response.data[a].variant[b].variant_img).toContain(typeof String());
                expect(typeof response.data[a].variant[b].variant_sku).toContain(typeof String());
                expect(typeof response.data[a].variant[b].is_problematic_stock).toContain(typeof Boolean());
                expect(typeof response.data[a].variant[b].total_stock).toContain(typeof Number());
                expect(typeof response.data[a].variant[b].last_stock_in_at).toContain(typeof String());
                expect(typeof response.data[a].variant[b].last_stock_out_at).toContain(typeof String());
                expect(typeof response.data[a].variant[b].created_at).toContain(typeof String());
                expect(typeof response.data[a].variant[b].last_purchase_price).toContain(typeof Number());
            }
        }
    }

    async assertMasterProductIdPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());
        expect(typeof response.data.product_name).toEqual(typeof String());
        expect(typeof response.data.img).toEqual(typeof String());
        expect(typeof response.data.product_sku).toEqual(typeof String());
        expect(typeof response.data.channel).toEqual(typeof String());
        expect(typeof response.data.description).toEqual(typeof String());
        expect(typeof response.data.pre_order).toEqual(typeof Boolean());
        expect(typeof response.data.condition).toEqual(typeof Number());
        expect(typeof response.data.stock).toEqual(typeof Number());
        expect(typeof response.data.price).toEqual(typeof Number());
        expect(typeof response.data.weight).toEqual(typeof Number());
        expect(typeof response.data.minimum_purchase).toEqual(typeof Number());
        expect(typeof response.data.is_single_item).toEqual(typeof Boolean());
        expect(typeof response.data.wholesale).toEqual(typeof Object());
        const total_variant = response.data.variants.length
        for (let a = 0; a < total_variant; a++) {
            expect(typeof response.data.variants[a].id).toEqual(typeof Number());
            expect(typeof response.data.variants[a].variant_id).toEqual(typeof Number());
            expect(typeof response.data.variants[a].variant_name).toEqual(typeof String());
            expect(typeof response.data.variants[a].price).toEqual(typeof Number());
            expect(typeof response.data.variants[a].stock).toEqual(typeof Number());
            expect(typeof response.data.variants[a].img).toEqual(typeof String());
            expect(typeof response.data.variants[a].sku).toEqual(typeof String());
        }
    }
}
module.exports = {MasterProductsAPI}
