const { expect } = require("@playwright/test");
const {MasterProductsAPI} = require("./master_products");
const endpoint = '/inventory/master-products/stocks/movement?';
const endpoint1 = '/inventory/master-products/stocks/movement/cost_of_goods';
let channels = []

class StocksMovementAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createStockInOneProductAllChannels(cookies, product_id, quantity, price){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                { "channels" :
                        [
                            {
                            "channel_name": "Toko Akun",
                            "channel_type": "offline",
                            },
                            {
                            "channel_name": "tokopedia",
                            "channel_type": "online",
                            },
                            {
                            "channel_name": "shopee",
                            "channel_type": "online",
                            },
                            // { still on development
                            // "channel_name": "tiktok",
                            // "channel_type": "online",
                            // }
                        ],
                    "description": "",
                    "items":
                        [
                            {
                                "master_product_variant_id": product_id,
                                "stock_movement_qty": quantity,
                                "price": price
                            }
                        ],
                    "stock_movement_type" : "purchase",
                    "stock_movement_time" : await this.getCurrentDateTime()
            }
        });

        expect(response.status()).toEqual(201);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);

        //console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        //console.log('response: '+ JSON.stringify(apiResponse));

        return quantity;
    }

    async createStockInOneProductTiktokChannel(cookies, product_id, quantity, price){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                { "channels" :
                        [
                            {
                                "channel_name": "Toko Akun",
                                "channel_type": "offline",
                            },
                            {
                                "channel_name": "tiktok",
                                "channel_type": "online",
                            }
                        ],
                    "description": "",
                    "items":
                        [
                            {
                                "master_product_variant_id": product_id,
                                "stock_movement_qty": quantity,
                                "price": price
                            }
                        ],
                    "stock_movement_type" : "purchase",
                    "stock_movement_time" : await this.getCurrentDateTime()
                }
        });

        expect(response.status()).toEqual(201);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
    }

    async createStockInMultiProductAllChannels(cookies, product_id1, product_id2, quantity, price){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                { "channels" :
                        [
                            {
                                "channel_name": "Toko Akun",
                                "channel_type": "offline",
                            },
                            {
                                "channel_name": "tokopedia",
                                "channel_type": "online",
                            },
                            {
                                "channel_name": "shopee",
                                "channel_type": "online",
                            },
                            // { still on development
                            // "channel_name": "tiktok",
                            // "channel_type": "online",
                            // }
                        ],
                    "description": "",
                    "items":
                        [
                            {
                                "master_product_variant_id": product_id1,
                                "stock_movement_qty": quantity,
                                "price": price
                            },
                            {
                                "master_product_variant_id": product_id2,
                                "stock_movement_qty": quantity,
                                "price": price
                            }
                        ],
                    "stock_movement_type" : "purchase",
                    "stock_movement_time" : await this.getCurrentDateTime()
                }
        });

        expect(response.status()).toEqual(201);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
    }

    async getCurrentDateTime() {
        // Get the current date and time
        const currentDate = new Date();

        // Format the date to match the desired format
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        const day = String(currentDate.getDate()).padStart(2, '0');
        const hours = String(currentDate.getHours()).padStart(2, '0');
        const minutes = String(currentDate.getMinutes()).padStart(2, '0');
        const seconds = String(currentDate.getSeconds()).padStart(2, '0');
        const timezoneOffset = currentDate.getTimezoneOffset();
        const timezoneHours = Math.floor(Math.abs(timezoneOffset / 60)).toString().padStart(2, '0');
        const timezoneMinutes = (Math.abs(timezoneOffset) % 60).toString().padStart(2, '0');
        const timezoneSign = timezoneOffset >= 0 ? '-' : '+';
        const timezone = `${timezoneSign}${timezoneHours}:${timezoneMinutes}`;

        // Create the formatted date and time string
        const formattedDateTime = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${timezone}`;
        return(formattedDateTime); // Output the formatted date and time
    }

    async getStocksMovementSpecificProductAllChannels(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint + 'master_product_id=' + master_product_id, {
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

    async getStocksMovementAllChannels(cookies, master_product_id) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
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

    async assertStocksMappingPayload(response) {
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
            expect(typeof response.data[a].movement_id).toEqual(typeof Number());
            expect(typeof response.data[a].movement).toEqual(typeof String());
            expect(typeof response.data[a].movement_type).toEqual(typeof String());
            expect(typeof response.data[a].activity_date).toEqual(typeof String());
            expect(typeof response.data[a].description).toEqual(typeof String());
            expect(typeof response.data[a].total_product).toEqual(typeof Number());
            expect(typeof response.data[a].order_detail.channel).toEqual(typeof String());
            expect(typeof response.data[a].order_detail.marketplace_order_id).toEqual(typeof String());

            const product_list = response.data[a].product_list.length
            for (let b = 0; b < product_list; b++) {
                expect(typeof response.data[a].product_list[b].product_name).toContain(typeof String());
                expect(typeof response.data[a].product_list[b].product_sku).toContain(typeof String());
                expect(typeof response.data[a].product_list[b].product_sku).toContain(typeof String());
                expect(typeof response.data[a].product_list[b].min_movement_amount).toContain(typeof Number());
                expect(typeof response.data[a].product_list[b].max_movement_amount).toContain(typeof Number());
                expect(typeof response.data[a].product_list[b].is_single_item).toContain(typeof Boolean());
                expect(typeof response.data[a].product_list[b].total_movement_qty).toContain(typeof Number());
                expect(typeof response.data[a].product_list[b].total_movement_amount).toContain(typeof Number());
                expect(typeof response.data[a].product_list[b].total_variant_stock).toContain(typeof Number());

                const variant = response.data[a].product_list[b].variant.length
                for (let c = 0; c < variant; c++) {
                    expect(typeof response.data[a].product_list[b].variant[c].variant_name).toContain(typeof String());
                    expect(typeof response.data[a].product_list[b].variant[c].variant_img).toContain(typeof String());
                    expect(typeof response.data[a].product_list[b].variant[c].variant_sku).toContain(typeof String());
                    expect(typeof response.data[a].product_list[b].variant[c].variant_stock).toContain(typeof Number());
                    expect(typeof response.data[a].product_list[b].variant[c].movement_qty).toContain(typeof Number());
                    expect(typeof response.data[a].product_list[b].variant[c].amount).toContain(typeof Number());
                    expect(typeof response.data[a].product_list[b].variant[c].amount_type).toContain(typeof String());
                    expect(typeof response.data[a].product_list[b].variant[c].master_product_variant_id).toContain(typeof Number());
                }
            }
        }
    }

    async updateStockMovementCostOfGoods(cookies, cost_of_goods, master_product_variant_id, stock_movement_id){
        let response = await this.apiContext.patch(process.env.MARKETING_API_BASE_URL + endpoint1, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                {
                    "cost_of_goods": cost_of_goods,
                    "master_product_variant_id": master_product_variant_id,
                    "stock_movement_id": stock_movement_id,
                }
        });

        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint1);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async assertUpdateStockMovementCostOfGoods(response) {
        expect(response.status_code).toEqual(200);
        expect(response.message).toEqual('Success update stock cost of goods!');
    }
}
module.exports = {StocksMovementAPI}
