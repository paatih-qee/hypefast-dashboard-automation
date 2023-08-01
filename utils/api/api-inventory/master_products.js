const { expect } = require("@playwright/test")
const endpoint1 = '/inventory/master-products?search='
let channels = [], obj;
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
}
module.exports = {MasterProductsAPI}
