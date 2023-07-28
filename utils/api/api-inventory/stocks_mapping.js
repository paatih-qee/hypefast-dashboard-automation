const { expect } = require("@playwright/test")
const endpoint = '/inventory/master-products/stocks/mapping?'
let channels = []
let map = new Map();

class StocksMappingAPI {
    channel_name;
    channel_stock;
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
}
module.exports = {StocksMappingAPI}
