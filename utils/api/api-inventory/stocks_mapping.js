const { expect } = require("@playwright/test");
const endpoint = '/inventory/master-products/stocks/mapping?';
let channels = []
let map = new Map();

class StocksMappingAPI {
    channel_name;
    channel_stock;
    master_product_id;
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getAllStocksAllChannels(cookies) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();

        console.log('status: '+ response.status());
        console.log('response: ' + JSON.stringify(apiResponse))

        expect(response.status()).toEqual(200);
        return apiResponse
    }

    async getSpecificStockAllChannels(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();

        console.log('status: '+ response.status());
        console.log('response: ' + JSON.stringify(apiResponse));

        expect(response.status()).toEqual(200);
        return apiResponse
    }

    async getFirstProductId(cookies) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();
        console.log('status: '+ response.status());

        return apiResponse.data[0].master_product_id.toString();
    }

    async getFirstProductName(cookies) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();
        console.log('status: '+ response.status());

        return apiResponse.data[0].product_name.toString();
    }

    async validateAllChannelsFromStocks(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();
        console.log('status: '+ response.status());

        const jsonData = JSON.stringify(apiResponse);
        const dataObject = JSON.parse(jsonData);
        const channelStock = dataObject.data[0].variant[0].channel_stock;

        for (const item of channelStock) {
            const channel = item.channel;
            channels.push(channel)
        }

        expect(channels.includes('offline')).toBeTruthy();
        expect(channels.includes('tokopedia')).toBeTruthy();
        expect(channels.includes('shopee')).toBeTruthy();
        // expect(channels.includes('tiktok')).toBeTruthy(); tiktok still in development

        console.log(channels);
        return apiResponse;
    }

    async validateStocksAreExistFromCertainProduct(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();

        const jsonData = JSON.stringify(apiResponse);
        const dataObject = JSON.parse(jsonData);
        const channelStock = dataObject.data[0].variant[0].channel_stock;

        for (const entry of channelStock) {
            expect(channelStock.some((entry) => entry.channel === 'offline' && entry.stock > 0)).toBeTruthy();
            expect(channelStock.some((entry) => entry.channel === 'shopee' && entry.stock > 0)).toBeTruthy();
            expect(channelStock.some((entry) => entry.channel === 'tokopedia' && entry.stock > 0)).toBeTruthy();
            // expect(channelStock.some((entry) => entry.channel === 'tiktok' && entry.stock > 0)).toBeTruthy(); still on development
            map = map.set(entry.channel, entry.stock);
        }
        return map;
    }

    async validateStocksAreMatchFromCertainProduct(cookies, master_product_id, map) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();

        const jsonData = JSON.stringify(apiResponse);
        const dataObject = JSON.parse(jsonData);
        const channelStock = dataObject.data[0].variant[0].channel_stock;

        for (const entry of channelStock) {
            expect(channelStock.some((entry) => entry.channel === 'offline' && entry.stock === map.get('offline'))).toBeTruthy();
            expect(channelStock.some((entry) => entry.channel === 'shopee' && entry.stock === map.get('shopee'))).toBeTruthy();
            expect(channelStock.some((entry) => entry.channel === 'tokopedia' && entry.stock === map.get('tokopedia'))).toBeTruthy();
            // expect(channelStock.some((entry) => entry.channel === 'tiktok' && entry.stock === map.get('tiktok'))).toBeTruthy(); still on development
        }
    }

    async assertStockMappingPayload(response) {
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
            expect(typeof response.data[a].is_single_item).toEqual(typeof Boolean());
            expect(typeof response.data[a].total_allocated_stock).toEqual(typeof Number());

            const total_variant = response.data[a].variant.length
            for (let b = 0; b < total_variant; b++) {
                expect(typeof response.data[a].variant[b].master_product_variant_id).toEqual(typeof Number());
                expect(typeof response.data[a].variant[b].variant_name).toEqual(typeof String());
                expect(typeof response.data[a].variant[b].variant_img).toContain(typeof String());
                expect(typeof response.data[a].variant[b].variant_sku).toContain(typeof String());
                expect(typeof response.data[a].variant[b].is_problematic_stock).toContain(typeof Boolean());
                expect(typeof response.data[a].variant[b].allocated_stock).toContain(typeof Number());
                expect(typeof response.data[a].variant[b].amount).toContain(typeof Number());
                expect(typeof response.data[a].variant[b].amount_type).toContain(typeof String());

                const total_channel_stock = response.data[a].variant[b].channel_stock.length
                for (let c = 0; c < total_channel_stock; c++) {
                    expect(typeof response.data[a].variant[b].channel_stock[c].variant_id).toEqual(typeof Number());
                    expect(typeof response.data[a].variant[b].channel_stock[c].channel).toEqual(typeof String());
                    expect(typeof response.data[a].variant[b].channel_stock[c].stock).toEqual(typeof Number());
                    expect(typeof response.data[a].variant[b].channel_stock[c].is_problematic_stock).toEqual(typeof Boolean());
                }
            }
        }
    }

    async updateStockMappingOneProductAllChannels(cookies, map, update_stock){
        let endpoint = '/inventory/master-products/stocks/mapping';
        let response = await this.apiContext.put(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type':'application/json',
                'Accept':'application/json',
                'Cookie':cookies
            },
            data:[{
                "channel": map[0].channel,
                "variant_id": map[0].variant_id,
                "shop_id": map[0].shop_id,
                "stock": update_stock
            },
            {
                "channel": map[1].channel,
                "variant_id": map[1].variant_id,
                "shop_id": map[1].shop_id,
                "stock": update_stock
            },
            {
                "channel": map[2].channel,
                "variant_id": map[2].variant_id,
                "shop_id": map[2].shop_id,
                "stock": update_stock
            }]
        });

        expect(response.status()).toEqual(200);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);
        const dataObject = JSON.parse(jsonData);

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
        console.log('Update stock for all channels : ' +
            map[0].channel + ' ' + update_stock + ', ' +
            map[1].channel + ' ' + update_stock + ', ' +
            map[2].channel + ' ' + update_stock)
    }

    async updateStockMappingSekaligusProductAllChannels(cookies, map1, map2, update_stock){
        let endpoint = '/inventory/master-products/stocks/mapping';
        let response = await this.apiContext.put(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type':'application/json',
                'Accept':'application/json',
                'Cookie':cookies
            },
            data:[{
                "channel": map1[0].channel,
                "variant_id": map1[0].variant_id,
                "shop_id": map1[0].shop_id,
                "stock": update_stock
            },
            {
                "channel": map1[1].channel,
                "variant_id": map1[1].variant_id,
                "shop_id": map1[1].shop_id,
                "stock": update_stock
            },
            {
                "channel": map1[2].channel,
                "variant_id": map1[2].variant_id,
                "shop_id": map1[2].shop_id,
                "stock": update_stock
            },
            {
                "channel": map2[0].channel,
                "variant_id": map2[0].variant_id,
                "shop_id": map2[0].shop_id,
                "stock": update_stock
            },
            {
                "channel": map2[1].channel,
                "variant_id": map2[1].variant_id,
                "shop_id": map2[1].shop_id,
                "stock": update_stock
            },
            {
                "channel": map2[2].channel,
                "variant_id": map2[2].variant_id,
                "shop_id": map2[2].shop_id,
                "stock": update_stock
            },
            ]
        });

        expect(response.status()).toEqual(200);

        const apiResponse = await response.json();
        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
        console.log('Update stock for all channels : ' +
            map1[0].channel + ' ' + update_stock + ', ' +
            map1[1].channel + ' ' + update_stock + ', ' +
            map1[2].channel + ' ' + update_stock + ', ' +
            map2[0].channel + ' ' + update_stock + ', ' +
            map2[1].channel + ' ' + update_stock + ', ' +
            map2[2].channel + ' ' + update_stock)
    }

    async getVariantChannelStockAndProblematicStock(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);
        const dataObject = JSON.parse(jsonData);
        const channelStock = dataObject.data[0].variant[0].channel_stock;

        map = channelStock.map(entry => ({
            variant_id: entry.variant_id,
            shop_id: entry.shop_id,
            channel: entry.channel,
            stock: entry.stock,
            is_problematic_stock: entry.is_problematic_stock
        }));
        console.log(map);
        return map;
    }

    async assertSpecificStockAfterUpdated(cookies, master_product_id, map) {
        let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        response = await response.json();

        const total_product = response.data.length;
        for (let a = 0; a < total_product; a++)  {
            const total_variant = response.data[a].variant.length
            for (let b = 0; b < total_variant; b++) {
                const total_channel_stock = response.data[a].variant[b].channel_stock.length
                for (let c = 0; c < total_channel_stock; c++) {
                    expect(response.data[a].variant[b].channel_stock[c].variant_id).toEqual(map[c].variant_id);
                    expect(response.data[a].variant[b].channel_stock[c].channel).toEqual(map[c].channel);
                    expect(response.data[a].variant[b].channel_stock[c].stock).toEqual(map[c].stock);
                }
            }
        }
    }

    async assertAfterStockInTiktokConnectionOnlyButExpiredConnection(cookies, master_product_id, map, quantity) {
        let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        response = await response.json();

        expect(response.data[0].variant[0].channel_stock[0].channel).toEqual('offline');
        expect(response.data[0].variant[0].channel_stock[0].stock).toEqual(map.get('total_stock') + quantity);
        expect(response.data[0].variant[0].channel_stock[1].channel).toEqual('tiktok');
        expect(response.data[0].variant[0].channel_stock[1].stock).toEqual(map.get('total_stock') + 0);

        console.log(response);
    }
}
module.exports = {StocksMappingAPI}
