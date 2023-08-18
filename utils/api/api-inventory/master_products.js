const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products?search=';
const endpoint2 = '/master-products/';
const endpoint3 = '/master-products/sync/';
const endpoint4 = '/inventory/master-products';
const endpoint5 = '/upload/image';
let obj;
let map = new Map();
const randomizer = require('../../../helper/randomizer_user_saas');

class MasterProductsAPI {
    min_last_purchase_price;
    max_last_purchase_price;
    total_variant_stock;
    total_stock;
    number;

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

    async syncChannels(channel) {
        for (this.number = 0; this.number < channel; this.number++) {
            channel[this.number] = channel;
        }
        return channel[this.number];
    }

    async syncChannelProduct(cookies, ...channel){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint3, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                {
                    "channel": [await this.syncChannels(channel)]
                }
        });

        if (response.status() === 400) {
            console.log('Sinkronisasi masih berlangsung.');
        } else {
            expect(response.status()).toEqual(200);
        }

        const apiResponse = await response.json();
        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint3);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async assertSyncChannelProduct(response) {
        if (response.status_code === 200) {
            expect(response.message).toEqual('Product sync in progress');
        }

        if (response.status_code === 400) {
            expect(response.message).toEqual('Sinkronisasi masih berlangsung.');
        }
        console.log(response)
    }

    async randomChar() {
        console.log(await randomizer.RandomChar());
    }

    async createMelakaProduct(cookies, product_name, sku, stock, min_purchase, price, weight, is_preorder, condition){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint4, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                {
                    "product_name": product_name,
                    "description": product_name + "description",
                    "images": [
                        {
                            "file": {},
                            // currently for product image in google cloud, use static id and img_url
                            // that already provided in google cloud, will improve later about this
                            "id": "34cc88f2-eb1f-484f-80ea-0dbe10fbeacc",
                            "img_url": "https://storage.googleapis.com/stg-melaka-public-marketing-promotion/images/HTA4tnwz0HJ/2023/8/17/34cc88f2-eb1f-484f-80ea-0dbe10fbeacc.jpeg"
                        }
                    ],
                    "sku": sku,
                    "stock": stock,
                    "minimum_purchase": min_purchase,
                    "price": price,
                    "weight": weight,
                    "preorder" : {
                        "is_preorder": is_preorder
                    },
                    "condition": condition
                }
        });
        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint4);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async assertCreateMelakaProduct(response) {
        expect(response.status_code).toEqual(200)
        expect(response.message).toEqual('Success Create Product!');
        console.log(response)
    }

    async createProductToMarketplace(cookies, master_product_id, channel, price, stock, marketplace_category_id, marketplace_courier_id){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint4 + '/' + master_product_id + '/channel/' + channel, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                {
                    "channel": channel,
                    "price": price,
                    "stock": stock,
                    "variant" : {
                        "products": [],
                        "selection": []
                    },
                    "marketplace_category_id": marketplace_category_id,
                    "marketplace_courier_id": [
                        marketplace_courier_id
                    ]
                }
        });
        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint4);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async assertCreateProductToMarketplace(response) {
        expect(response.status_code).toEqual(200)
        expect(response.message).toEqual('Success Create Product Marketplace!');
        console.log(response)
    }
}
module.exports = {MasterProductsAPI}
